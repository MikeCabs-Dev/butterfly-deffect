# THE BUTTERFLY (D)EFFECT — Living Development Document

_Last updated: 2026-12-08_

This is the project's living technical document. Every milestone updates it.

---

## 1. Current status

| Item | Status |
|---|---|
| Version | **Prototype 1.0 ("Chronos"): all 6 tasks done on PC, 2026-12-08 (section 21; test pass and evaluation in section 22). Uploaded 2026-12-08 (build #29 passed). The owner's phone check: "looks good".** Next: **Prototype 1.1, Polish part four: built and checked on PC 2026-12-08 (sections 23–24), uploaded 2026-12-08 (builds #30 and #31 passed). The owner's phone check: "check is good".** Next: **Prototype 1.2, the second mission in Paris, 1889 (section 25, approved 2026-12-08): built and checked on PC 2026-12-08 (test pass in section 26). Uploaded 2026-12-08 (build #33 passed; #32 was replaced by it). The owner's phone check: "check is good".** Next: **Prototype 1.3, "The view from the tower" (Paris, chapter two): plan approved 2026-12-08 (section 27), built and checked on PC 2026-12-08 (test pass in section 28). Uploaded 2026-12-08 (build #36 passed; #34 and #35 were replaced by it). The owner's phone check: "check is good".** Next: **Prototype 1.4, "The top of the tower" (Paris, chapter three and the mission's end): approved 2026-12-10 and built (sections 29–30). PC test pass done; uploaded 2026-12-10 (build #39). The owner's phone check: "looks good".** Next: **Prototype 1.5, "The other traveller" (Lisbon, 1908; the third mission, chapter one): approved 2026-12-10 and built (sections 31–32). PC test pass done; uploaded 2026-12-10 (build #42 passed). The owner's phone check: "looks good".** Next: **Prototype 1.6, "The room at the top" (Lisbon, chapter two): approved with the defaults and built 2026-12-10 (section 33), checked on the PC (section 34). Not uploaded yet (the owner said "not yet").** Next: **Prototype 1.14, "The Crystal" (the sixth mission begins): approved with the defaults, built and tested on the PC 2026-12-10 (sections 49 and 50). Not uploaded yet; 1.13 and 1.14 wait together for the owner's word.** **The road to the end (section 51): two more chapters of THE CRYSTAL, then Rome 44 BC and Berlin 1933 with two chapters each; the game ends with 1.20.** **Cameos (section 52): a real historical figure in every mission; the five old ones are built.** **Prototype 1.15 and 1.16 built and checked on the PC: THE CRYSTAL is finished (sections 53, 54). 1.17 and 1.18, THE IDES (Rome), built and checked: the mission is finished (sections 55, 56). 1.19 and 1.20, THE LEGACY (Berlin), built and checked: **the game is complete, from London 1888 to THE END** (sections 57, 58). 1.13 to 1.20 uploaded to GitHub on 2026-12-10.** Next: **Prototype 1.7, "Belém" (the end of Lisbon): approved with the defaults and built 2026-12-10 (section 35), checked on the PC (section 36). 1.6 and 1.7 uploaded together 2026-12-10 (build #45 passed, with the type check). The owner's phone check: "looks good". 1.6 and 1.7 are done.** Next: **Prototype 1.8, "Upstairs" (the fourth mission, chapter one): built and tested on the PC 2026-12-10 (sections 37 and 38). Waiting for the owner's go-ahead to upload.** Next: **Prototype 1.9, "Midnight" (UPSTAIRS, chapter two): built and tested on the PC 2026-12-10 (sections 39 and 40). 1.8 and 1.9 wait to be uploaded together, when the owner says so.** **Prototype 1.10, "The Glass Island" (the end of UPSTAIRS), built and tested on the PC 2026-12-10 (sections 41 and 42). 1.8, 1.9 and 1.10 wait to be uploaded together, when the owner says so.** **Prototype 1.11, "The Seventh Ripple" (the fifth mission, chapter one), built and tested on the PC 2026-12-10 (sections 43 and 44). Uploaded 2026-12-10 together with 1.8, 1.9 and 1.10 (build #48, passed). Next: the owner's phone check, and **Prototype 1.12, "Tomorrow Night", built and tested on the PC 2026-12-10 (sections 45 and 46), uploaded 2026-12-10 (build #51). Next: the owner's phone check, and **Prototype 1.13, "The Cellar" (the end of THE SEVENTH RIPPLE): approved with the defaults, built and tested on the PC 2026-12-10 (sections 47 and 48). Not uploaded yet (the owner said "not yet").** Next: **Prototype 1.14, "The Crystal" (the sixth mission begins): approved with the defaults, built and tested on the PC 2026-12-10 (sections 49 and 50). Not uploaded yet; 1.13 and 1.14 wait together for the owner's word.** **The road to the end (section 51): two more chapters of THE CRYSTAL, then Rome 44 BC and Berlin 1933 with two chapters each; the game ends with 1.20.** **Cameos (section 52): a real historical figure in every mission; the five old ones are built.** **Prototype 1.15 and 1.16 built and checked on the PC: THE CRYSTAL is finished (sections 53, 54). 1.17 and 1.18, THE IDES (Rome), built and checked: the mission is finished (sections 55, 56). 1.19 and 1.20, THE LEGACY (Berlin), built and checked: **the game is complete, from London 1888 to THE END** (sections 57, 58). 1.13 to 1.20 uploaded to GitHub on 2026-12-10.** New games start at Chronos HQ in 2048, jump to 1888, come home for the debrief and see the timeline wall. Before that: 0.9 ("The book of names") uploaded 2026-12-07, phone check "looks good". |
| **Play link** | **https://mikecabs-dev.github.io/butterfly-deffect/** (rebuilt automatically by GitHub on every save to `main`) |
| Node.js on dev PC | **Not installed** (needed to run the game locally) |
| Git on dev PC | **Not installed** (GitHub is used through the website for now) |
| GitHub repository | https://github.com/MikeCabs-Dev/butterfly-deffect (public). Prototype 0.2 uploaded |
| Project brief | `docs/MASTER_PROMPT.md` |
| Runs in browser | **Yes.** It loads with no console errors (checked in Claude's built-in browser, 2026-12-06) |
| Production build (`npm run build`) | **Passes** on GitHub Actions (B1 fixed) |
| Tested on phone | **0.3 tested on the owner's phone (2026-12-06): "all good".** No figures recorded (FPS, heat, battery) |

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

### 0.3 testing checklist (task 7)

**PC: checked by Claude on 2026-12-06** (local test page, scripted key presses and clicks, starting from a brand-new game):
- [x] **Full mission in order**, with no errors. The objective steps through all 5:
  1. resident;
  2. plaque;
  3. enter the office and read the note;
  4. talk to the clerk;
  5. the choice-dependent objective.

  Leaving the office puts you back on the pavement outside the door. At the end the journal shows 5 clues and 1 decision.

  **Correction (found in 0.4 task 4):** 5 clues was wrong; it should be 4. The 5th was the clerk's clue written twice. A bug made the office door re-record the last answer's clue. I missed it in this check. It is fixed for 0.4, but the 0.3 play link still has it until the next upload.
- [x] **Both answers to the clerk** give the right replies, clue, objective, journal decision and repeat line (tested in task 5).
- [x] **Collisions, walking for real:** you stop 0.8 m from the resident and from the clerk. The desk, west wall and south barricade all stop you. The pavement height is correct.
- [x] **Saving:** reloading mid-mission keeps everything, NEW GAME needs two presses and clears it, and a broken save starts a fresh game (tested in task 6).
- [x] **Performance:** 60 FPS (the screen's limit) in both places, with 15–20 draw calls in the street and 25–34 in the office.
- [x] **Phone-size layout (740×360 emulation):** objective, toast, journal, question buttons and joystick don't overlap. The "PROTOTYPE 0.3 · DEV" label fits.
- [x] **Load time (play link, after upload):** the page loads in 0.9 s on the dev PC, downloading about 1.1 MB. Phone load time over mobile data is still to be checked by the owner.

**Phone (landscape): tested by the owner on their phone on 2026-12-06, result "all good".** The items below are passed on the owner's word. No figures were recorded.
- [x] Portrait shows the "rotate" message, and FULL SCREEN works.
- [x] Joystick: walking slowly and running at the edge both feel right. Camera drag and pinch-zoom work while walking.
- [x] INTERACT, dialogue, and tapping the answer buttons are all comfortable. The text is readable.
- [x] The journal opens by tapping the objective. NEW GAME works.
- [x] Inside the office, the camera isn't too cramped.
- [x] Close the browser app completely mid-mission, reopen the link: progress is kept.
- [~] After 10 minutes: FPS, heat and battery: reported fine, no figures.

**Feel (1–5), owner:** not scored (overall "all good").

**Next:** the written Go / No-Go evaluation for 0.3 is in section 7.

---

## 7. Go / No-Go evaluation: Prototype 0.3 (2026-12-06)

**Decision: GO.** Keep the technology (Babylon.js + TypeScript + Vite) and the design (third-person, browser, PC + phone landscape). Start Stage C (the London vertical slice) in small steps, beginning with Prototype 0.4 (section 8).

**How solid this is:**
- The PC results were tested and measured.
- The phone results come from the owner's own test ("all good"), with no FPS or heat figures.
- The 0.2 condition (a real phone check before the world grows) is now met in substance.
- A figure would still help before the world gets much bigger. So 0.4's test pass asks for just one number: the FPS shown by `?fps` in the busiest spot.

### 1. What works
- **A tiny complete mission beat**, on PC and phone:
  1. arrive;
  2. follow the objective;
  3. talk to people and examine things;
  4. enter a building;
  5. discover THE LEGACY;
  6. make a choice that changes the next objective.
- **Stage A and B systems, in small form:**
  - one interior with doors and fades;
  - a paged dialogue system with answer choices;
  - the clue journal with decisions;
  - objectives that react to choices;
  - saving progress in the browser, with NEW GAME;
  - simple character animation (bob, lean, breathing, glances).
- **Mobile:** rotate message, fullscreen, safe areas, pinch-zoom and a joystick that controls speed. The owner found these fine on a real phone.
- **Performance:** 60 FPS on PC, with 15–20 draw calls in the street and 25–34 in the office. The page loads in 0.9 s (1.1 MB).
- **Code:** 18 small files, with story content kept in `story.ts`. Each upload is built and type-checked automatically, and every build passed.

### 2. What doesn't work, or isn't built
- The story stops at objective 5. The lodging house and the Red Lion don't exist yet, so the choice has no consequence beyond a different objective.
- There's no sound at all.
- There are only 2 people, and the street is one short, closed road.

### 3. What needs improvement
- **Sense of place:** still grey boxes with flat colours. The atmosphere comes from fog and the lamp only.
- **People:** all built from capsules and spheres, identical except for colour and hats. That's fine for testing, but with 10–15 NPCs they will need more variety (height, build, clothes, a few props).
- **Adding a room is slow:** each interior is placed by hand, piece by piece, in code. That works for one office, but the vertical slice needs several rooms.

### 4. Technical limitations found
- **The test tools are fragile:**
  - The local test page and server live in a temporary scratch folder that a reboot or clean-up could delete.
  - Testing relies on Claude's browser tricks, because Node.js and Git still aren't installed.
  - The tools are easy to recreate, but they should be kept inside the project (task 1 of 0.4).
- **Collisions:** rectangles and circles are still enough for street and rooms. Irregular spaces (stairs, corners) would need more.
- **Saving:** the save stays in one browser on one device. That's acceptable for a prototype; cross-device saving would need a server and isn't needed.

### 5. Is the current technology appropriate?
**Yes.** Three prototypes in, nothing in Babylon.js has blocked or slowed us down. Interiors, dialogue choices and saving were all simple to build, and phone performance has headroom.

### 6. Is the current scope achievable?
**Yes, in steps.** 0.3 added 6 features in one working day, each tested before the next. Stage C (a neighbourhood, several interiors, 10–15 NPCs) is the right next goal, if it's split into prototypes of about 6–7 tasks. The two things that must get cheaper first are adding a room and adding a person.

### 7. Recommended changes to the strategy
1. **Write the mission before building it:** a short story outline for The Missing Witness (who, where, what each choice leads to, how it ends), approved by the owner. Stage C is mostly content, and content needs a plan.
2. **Make rooms and people cheap to add** (a room builder and varied NPC looks) before adding many of them.
3. **Give the choice a real consequence first.** That's the most important experience the brief asks for ("meaningful choices and consequences").
4. **Keep the test tools inside the project,** and keep uploading per session. Installing Node.js and Git is still optional but would make things sturdier.

---

## 8. Prototype 0.4 plan: "The Missing Witness, the choice matters" (approved 2026-12-06)

**Goal:** the first step of Stage C. Give the clerk choice a real consequence, by building the two places it sends you and finding (or missing) Mr. Hale. Make rooms and people cheap to add on the way, and add life and sound to the street. It stays small: no new streets yet.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Keep the test tools safe** | Move the local test server and test page builder from the temporary scratch folder into the project (`tools/`), with a short note on how to start them. Nothing in the game changes. | The local test page still works when started from the project folder. |
| 2 | **Mission outline (writing, no code)** | A short document, `docs/MISSION_MISSING_WITNESS.md`: who Hale is, who the "girl who saw too much" is, what happens on each path, and how this mission beat ends. **You approve or change it before anything is built.** | You read it and say yes or adjust it. |
| 3 | **Room builder** | Turn the office code into a reusable "room" recipe: size, door, wall and floor colours, a lamp and a furniture list. Rebuild the Gazette office with it, looking and behaving the same. | The office is unchanged, with the same collisions and camera. A new room takes a few lines. |
| 4 | **The lodging house** | A building across the street you can enter: a hallway and Hale's room upstairs (shown as a second room, so no stairs needed), plus a landlady. **Honest path:** you meet Hale and he tells you about the missing witness. | Both paths can reach it. What you find depends on your choice, and it's saved. |
| 5 | **The Red Lion** | A small pub interior with a barman and 2 drinkers. **Lie path:** Hale isn't there. The barman lets slip that Pike warned Hale about a stranger, so when you reach the lodging house Hale has fled, leaving only a note. You learn less, and an ally is lost. | Each path has its own lines, clues and objective. The journal decisions explain why things went differently. |
| 6 | **Life in the street** | 3–4 more people with varied looks (height, build, coat colours, hats or none), each with a short line, and one optional clue. Simple shop signs for the three buildings. | No FPS drop on phone. The street reads as a place. |
| 7 | **Sound (small)** | Free (CC0) ambient street sound, plus a soft sound for doors and journal updates. A mute button, and nothing plays until your first tap or key (browsers require that). | It plays on PC and phone. Mute works. The download stays small. |
| 8 | **0.4 test pass** | PC checklist, your phone check, and **one number: the FPS shown by `?fps` in the busiest place**. A short evaluation. | Decide the next step: more of Whitechapel, or polish. |

**Not included in 0.4 (on purpose):** new streets, skeletal animations, detailed graphics or textures, music, time travel or Chronos HQ, a full mission ending. The outline (task 2) decides where this beat stops.

**Open question for you:** in task 5, should the lie path be clearly worse (Hale is gone), or just different (you learn the same things another way)? The plan above assumes "worse but recoverable", because it makes the choice feel real without blocking the story.

---

## 9. Prototype 0.4 test pass and evaluation (task 8, 2026-12-06)

### PC checklist: checked by Claude (local test page, from a new game each time)
- [x] **Honest path, start to finish** (Pike truth, Hale, share the note, then Nell): the objectives run lodging house → Hale → "Find Ada Finch…". The chapter card shows once. 7 clues, 2 decisions.
- [x] **Lie path, start to finish** (Pike lie, Red Lion, tell Pell the truth, the letter): the objectives run Red Lion → lodging house → Hale's room → "Find Ada Finch…". Hale is absent. The card shows once. 7 clues, 2 decisions.
- [x] **Other answers** (keep the note from Hale, stay silent with Pell): checked in tasks 4–5 (5 clues each before Nell).
- [x] **Reload** inside Hale's room: same spot, same journal, and the card doesn't come back.
- [x] **Performance:** 60 FPS everywhere on the dev PC. Draw calls: street 52–55, Red Lion 39, office 26, lodging hall 23, Hale's room 23 (task 6 figures, measured looking both ways).
- [x] **Sound:** starts after the first click, and mute is remembered (task 7). *How it sounds is not checked.*
- [x] **Code:** 0 type errors (browser check). No errors in any run.

### Phone: checked by the owner (iPhone, home-screen app, landscape), result "looks good"
The owner found the picture squashed after turning the phone. That was fixed and uploaded, and then confirmed "looks good". The items below pass on the owner's word. **No FPS figure was recorded.**
- [x] Play either path to the end.
- [ ] **One number (not recorded):** the FPS with `?fps` at the top of the street. Still useful later.
- [x] Sound and SOUND OFF.
- [x] Camera indoors, and the signs.

### Evaluation (confirmed 2026-12-06: GO, the owner moved on to the recommended 0.5)
**What works:**
- The first chapter of The Missing Witness is complete and playable on both paths. The clerk choice now has a real, saved consequence: who you meet, what you learn, and how people treat you.
- Rooms and people are now cheap to add:
  - a room is a short recipe;
  - a new look is one line;
  - lines and clues can depend on earlier choices.
- The street feels inhabited: 6 people in the street, 3 in the pub, signs, and sound.
- Performance has headroom: at most 55 draw calls, after the hidden-rooms fix.

**What's weak:**
- **Looks:** grey boxes and capsule people with no faces. Fine for testing, but it's now the biggest gap against the brief's "atmosphere".
- **Sound** is basic and hasn't been heard yet.
- **The first objective** ("Ask the locals…") only counts the resident.
- **Character variety** comes from colours and sizes only.

**Recommended next step: a short "look and feel" prototype (0.5) before growing the world.**
- The pipeline for more content works, so adding streets now would multiply the amount of placeholder art.
- A small 0.5 (about 5 tasks) would cover:
  - better lighting and fog;
  - simple textures for walls, cobbles and wood;
  - people with simple faces and clothes shapes;
  - sound tuning from your feedback;
  - a clearer first objective.
- The alternative is "more of Whitechapel" (a second street and Ada's chapter), with polish later.
- **Your call after the phone check.**

---

## 11. Prototype 0.5 plan: "Look and feel" (approved 2026-12-06; all 6 tasks done, see section 12)

**Goal:** make the street, the rooms and the people feel like 1888 Whitechapel without adding new places or story. Everything stays light for phones: textures are drawn in code (no image files to download or license), and the draw-call budget stays under about 70 on the street.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Light and fog** | Late-afternoon, overcast London: a colder sky and fog that hides the street's far end, warmer gas lamps with a soft glow, and darker corners. The rooms get warmer lamp light. | One screenshot on the street and one indoors, before and after. FPS and draw calls unchanged. |
| 2 | **Simple textures** | Brick for walls, cobbles with gaps, wood grain for floors and doors, and plaster for interiors, all drawn in code once and shared. | Screenshots, draw calls on the street (should stay about the same), and the download stays small. |
| 3 | **People with faces and clothes** | Simple faces (eyes, brows, and a mouth or moustache), visible hands, coats that flare below the waist, and better hats and shawls, all from the same few shapes so it stays cheap. A small idle sway. | A close-up of 3 people. The street's draw calls stay under 70. |
| 4 | **Sound tuning** | Adjust the murmur, cart and door sounds from your feedback. Add one or two small touches (footsteps on cobbles, a pub murmur in the Red Lion). | You listen on your phone. |
| 5 | **A clearer first objective** | "Ask the locals…" counts everyone you talk to on the street, not only the resident, and the objective says what you're looking for. | A new game: the objective moves on after talking to any 2 locals. |
| 6 | **0.5 test pass** | PC check, your phone check, and the FPS number at the top of the street. A short evaluation. | Decide: more of Whitechapel next, or more polish. |

**Not included in 0.5 (on purpose):** new streets or story, skeletal animation, image or 3D model files, music, time travel. (Skeletal animation was added after all, in task 3, at the owner's request: the legs had to move.)

---

## 12. Prototype 0.5 test pass and evaluation (task 6, 2026-12-06)

### PC checklist: checked by Claude (local test page)
- [x] **Honest path, start to finish, from a new game:** the objective runs "Ask the locals… (0 of 2)" → "(1 of 2)" after the resident → "Look around the newspaper office." after the sailor → the note → Pike (truth) → the lodging house → Hale (share the note) → "Find Ada Finch before THE LEGACY does." No errors.
- [x] **The new first objective:** any 2 street people count (also checked with the fruit seller plus Nell's first chat). An old save that had already spoken to the resident shows "1 of 2".
- [x] **Performance:** 60 FPS everywhere on the dev PC. Draw calls: street about 30 at the top of the street (0.4: 52–55), Red Lion 22, office 18, Hale's room 15, lodging hall 13. People cost about 23,000 points each but only 1 draw call.
- [x] **Sound:** footsteps and the pub's voices and glasses fire (measured). The owner listened on PC: "they are ok".
- [x] **Labels:** the corner label and the browser tab now say Prototype 0.5.
- [ ] **Type check:** not run locally since tasks 4–5 and the legs pass. The online build checks it on the next upload.

### Phone: on the owner's word
- [x] The owner counted the iPhone check of the new look as passed ("let's consider it's ok").
- [ ] **Not yet on the phone:** the new legs and shoes, footsteps and pub sounds, and the new objective (not uploaded yet). The FPS figure on the phone is still not recorded.

### Evaluation
**What works:**
- **The look has a standard now.** Fog and gas light, code-drawn brick, cobbles, wood and plaster, and people with sculpted faces, real eyes that blink, hair with a hairline, proper hats, tapered trousers, shoes, and a walk with bending knees. All of it is reusable: a new person is a short description, and a new street uses the same textures and light.
- **It got cheaper, not dearer:** the street went from 52–55 draw calls to about 30.
- **Sound feels alive:** footsteps on stone and wood, a murmuring pub, the street, doors and the journal chime, all made in code.
- **The opening is clearer:** the first objective says what you're looking for, counts, and every street person points you to the Gazette.

**What's weak:**
- **Phone speed with the new people is unmeasured.** Each person is about 23,000 points, and the street shows up to 6 people plus you. If a phone struggles, the head and hair detail can be lowered.
- **Faces are still stiff:** the eyes don't look at you, and nobody's mouth moves when they talk.
- **Hands are simple mittens,** and coats don't move with the legs.
- **The world is still one street and four rooms.**

**Recommended next step: grow the world (Prototype 0.6, "Where the river men go").**
- The look and sound are now good enough to build on, and everything new will reuse them.
- Chapter one already points to the next beat: Ada Finch is hiding "where the river men go", and Nell knows her.
- A 0.6 would add one new place by the river (for example a wharf and a waterside pub), Ada's chapter with a choice that matters, and one or two small polish items along the way (eyes that turn to look at you, for example).
- The alternative is another polish round first (hands, talking mouths, coats).
- **Your call.** → **Owner's decision (2026-12-06): more polish first** (section 13).

---

## 13. Prototype 0.6 plan: "Polish, part two" (started 2026-12-06 at the owner's request)

**Goal:** make people feel alive up close, before growing the world. Same rules as 0.5: everything made in code, still one draw call per person, and it has to stay light for phones.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **Eyes that move** | Eyes on their own bones. People glance about with small, quick eye movements when idle, and look you in the eye when you're close or talking to them. | A close-up while walking past someone: their eyes follow. |
| 2 ✅ | **Talking mouths** | While someone's lines are on screen, their mouth opens and closes in syllables. It stops when the line is finished. | A close-up during a conversation. |
| 3 ✅ | **Hands** | Hands with four fingers and a thumb, gently curled, instead of mittens. | A close-up of a hand. Points per person checked. |
| 4 ✅ | **Coats that move** | Coat tails and skirts swing with the legs when walking, instead of staying rigid. | The constable and the traveller frozen mid-stride. |
| 5 ✅ | **0.6 test pass** | PC check, phone check (with an FPS figure this time), a short evaluation. | Decide: grow the world (the river), or more polish. |

---

## 14. Prototype 0.6 test pass and evaluation (task 5, 2026-12-06)

### PC checklist: checked by Claude (local test page)
- [x] **Honest path, start to finish, from a new game:** "Ask the locals… (0 of 2)" → "(1 of 2)" after the resident → "Look around the newspaper office." after the sailor → the editor's note → Pike (truth) → the lodging house → the landlady → Hale (share the note) → "Find Ada Finch before THE LEGACY does." No errors. (The test page's earlier progress was put back afterwards.)
- [x] **Eyes:** glance about when idle, look you in the eye within 3 m, lead the body's turn (task 1).
- [x] **Mouths:** move in syllables for the length of the line, then close, only for the person speaking (task 2).
- [x] **Hands:** four curled fingers and a thumb (task 3).
- [x] **Coats:** long coats, dresses and jacket hems swing with the legs (task 4).
- [x] **Performance:** 60 FPS everywhere on the dev PC. Draw calls: street 20–30 depending on where you look, Red Lion 22, office 18, Hale's room 15, lodging hall 13, the same as 0.5. All four polish items together added no draw calls. People now cost about 26,700–29,900 points each (about 2% more for the hands); the mouths and coats use two-bone sharing, a little extra work for the graphics chip.
- [x] **Labels:** the corner label and the browser tab now say Prototype 0.6.
- [x] **Type check:** passed in the online build when 0.6 was uploaded.

### Phone: on the owner's word
- [x] **Owner (2026-12-06): "all good"** on the phone, so the speed is fine. No exact FPS number was given; if it's ever needed, the steps are below.
- [x] **FPS figure on the iPhone (how to read it).** Open `https://mikecabs-dev.github.io/butterfly-deffect/?fps` in Safari (the `?fps` shows the counter; the home-screen app can't take it). Read the number in three places: the top of the street, by the Red Lion's bar, and in the Gazette office. Above 30 is fine; below 25 means we lower some detail on phones.
- [x] A look at the new eyes, mouths, hands and coats on the phone (covered by "all good").

### Evaluation
**What works:**
- **People feel alive up close.** They look at you, talk with moving mouths, have real hands, and their coats move as they walk. Together with the faces and the look from 0.5, a close-up now holds up.
- **It cost almost nothing.** No new draw calls, about 2% more points, and every person gets it automatically because it's all in the shared figure recipe.
- **Everything is still reusable.** A new person in a new chapter gets eyes, mouth, hands and moving coat for free.

**What's weak:**
- **Phone speed is still unmeasured,** and it's the most important open question: people now do a little more work per frame (eyes, jaw, two-bone cloth).
- **Mouths open and close but don't shape words,** and the voices are text only. That's normal for this style of game.
- **Hands don't hold or point at anything,** and arms only swing. Gestures while talking would be the next step if wanted.
- **The world is still one street and four rooms.**

**Recommended next step: measure the phone, then grow the world (Prototype 0.7, "Where the river men go").**
- Upload 0.6 and read the phone FPS first. If it's low, a short fix (simpler people further away) comes before anything else.
- Then the river: Ada Finch is hiding "where the river men go", and Nell knows her. A new waterside place, Ada's chapter and a choice that matters.
- **Your call.** → **Owner's decision (2026-12-06): "all good, move on"**: the phone is fine, so we grow the world (section 15).

---

## 15. Prototype 0.7 plan: "Where the river men go" (chapter two, planned 2026-12-06)

**Goal:** the first new place since 0.4, and the end of the hunt for the missing witness. You go down to the river, find where the river men drink, follow the trail to Ada Finch, and make a choice about her that the next chapter will remember. Same rules as before: everything made in code, reusing the textures, light, people and sound we already have, and light enough for the phone.

**The story, in short:**
- **The way down:** a narrow passage at the bottom of the street (where the barricades are now) opens once you're looking for Ada. It leads down to **Cutter's Wharf**: a foggy quay by the Thames at night, with moored barges, a crane, stacked crates, a warehouse and gas lamps over black water.
- **Where the river men go:** **The Lantern & Oar**, a low waterside pub used by watermen and lightermen (the men who row and carry goods on the river). That's the place Ada meant.
- **The trail:** the river men don't talk to strangers. You have to earn it: the pub's landlady, an old lighterman, and a mudlark boy (a child who scavenges the riverbank) each know a piece. What you learned in chapter one changes what they tell you. Nell's message ("she's keeping her place by the lamp") is what makes Ada trust you.
- **Hale:** on the honest path he's at the wharf, watching, and helps you. On the lie path he's there too, hiding, because "he goes down to the river when he's frightened". You can make it right with him, or not.
- **A watcher:** a man in a good coat with a signet ring is asking questions on the quay. The river men are uneasy. He's THE LEGACY's. You don't fight him; you just need to know he's there, and not lead him to Ada.
- **Ada:** she's hiding in the loft of a moored barge. She's 15, frightened and sharp. She tells you what she saw at the table under the mark.
- **The choice that matters:** what to do with Ada. **Take her to Nell** (safe among friends, but close to the match works where THE LEGACY's men paid her foreman), **trust Hale** to get her out of London, or **take her to the police** (the constable, who seemed honest, but you can't be sure who THE LEGACY own). The journal records it, the chapter-end card reflects it, and chapter three will follow on from it.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **The way down** | The passage at the bottom of the street, open once you're looking for Ada (closed before, with a line explaining why). A door-style trip to the wharf and back. | The passage is shut on a new game and opens after Hale or his letter. Going down and back works and saves. |
| 2 ✅ | **Cutter's Wharf** | The new outdoor area: quay with stone edge and bollards, black water with moving lamp reflections and fog, two moored barges (one with a loft), a crane, crates and barrels, a warehouse front, gas lamps, walls and camera limits. River sounds: lapping water, creaking ropes, a distant ship's bell. | Walk the whole quay without falling in or getting stuck. 60 FPS on PC; draw calls kept low (target under 35). |
| 3 ✅ | **The Lantern & Oar** | A small waterside pub interior (low beams, a fire, nets and oars on the walls), with its landlady and two river men, using the room recipe and the pub murmur. | Walk in and out; everyone can be talked to. |
| 4 ✅ | **The trail** | New people (landlady, old lighterman, mudlark boy, the watcher with the ring) and their lines, clues and objectives for chapter two. What they say depends on chapter one (honest or lie, Hale shared or not, Nell talked to or not). | A scripted run of each path from chapter one: each gets its own lines and still reaches Ada. |
| 5 ✅ | **Hale at the river** | Hale at the wharf, different on each path, including a chance to make it right on the lie path. | Both paths: the right Hale scene, and the journal notes it. |
| 6 ✅ | **Ada and the choice** | Ada in the barge loft, her story, and the three-way choice. The journal's decisions, the chapter-end card and the save remember it, ready for chapter three. | Each of the three choices gives its own ending card and journal entry, and survives a reload. |
| 7 ✅ | **0.7 test pass** | Full play-through from a new game on both chapter-one paths, PC speed and draw calls, phone check, labels to 0.7, a short evaluation. | Decide what comes next. |

**Names and details are suggestions:** Cutter's Wharf, The Lantern & Oar and the new people are made up for the game; any can be changed before we build them.

---

## 16. Prototype 0.7 test pass and evaluation (task 7, 2026-12-07)

### PC checklist: checked by Claude (local test page, each run from NEW GAME)
- [x] **Honest path, start to finish:** resident, sailor, the Gazette, the editor's note, Pike (truth), Mrs. Pell, Hale (share the note) → END OF CHAPTER ONE card → Nell → the river gate → the watcher, Hale at the river (helps at once), Mrs. Rook (warm), Marr, Pip (Nell's word) → Ada → **trust Hale** → END OF CHAPTER TWO card. Every step worked, and the objective moved on at each one.
- [x] **Lie path, start to finish:** resident, costermonger, Pike (lie), the Red Lion's barman, Mrs. Pell (own up), the half-burnt letter → END OF CHAPTER ONE card → the wharf, Mrs. Rook (warm, via Mrs. Pell), Marr, Pip ("get Nell's word first", and his hint about Hale), Hale behind the crates (own up: second chance) → back up to Nell → Ada (three options, since Hale forgave you) → **the police** → END OF CHAPTER TWO card.
- [x] **Bug found and fixed:** on the lie run, the objective stayed stuck on "Look around the newspaper office." for the whole game, because that route skips the brass plaque and the editor's note. The bug was already in the uploaded 0.6. Talking to the clerk now moves that objective on, and the re-run moved on correctly at every step.
- [x] **Covered in tasks 4–6 rather than here:** the other chapter-one endings on the trail (all four), the other Hale scenes (keep lying: he leaves for good), and the Nell ending for Ada, with a reload.
- [x] **Performance (dev PC, 2.5 s in each place):** 60 FPS everywhere, worst single frame 18–19 ms. Draw calls: street 32 looking up from the bottom, Red Lion 22, Gazette office 18, lodging hall 13, Hale's room 11 (Hale not there on that path), Cutter's Wharf 21, Lantern & Oar 15. The new places stay under the 35 target; the street is slightly up on 0.6 (20–30) because of the new gate and sign.
- [x] **Labels:** the corner label and the browser tab now say Prototype 0.7.
- [ ] **Type check:** runs only in the online build, at the next upload.
- [x] No new errors in any run. (The test page's earlier progress was put back afterwards.)

### Phone: needs the owner (after the upload)
- [ ] **Play from the river gate down:** the wharf, the Lantern & Oar, the conversations and the choice buttons, in landscape on the iPhone home-screen app.
- [ ] **Speed:** it's fine if it feels smooth. If not, read `https://mikecabs-dev.github.io/butterfly-deffect/?fps` in Safari on the wharf (the busiest new place, with water, light streaks and four people).
- [ ] **Your existing save** on the phone should carry on: if you'd finished chapter one there, the gate at the bottom of the street is already open.

### Evaluation
**What works:**
- **Chapter two is complete and playable on both paths,** from the river gate to an ending card that depends on your choice. Chapter one now matters: who vouches for you, how much the river men tell you, whether Hale helps, and which options you get for Ada all come from what you did before.
- **Two new places with their own feel** (the foggy wharf with moving water and river sounds, and the low watermen's pub), seven new people, all made in code with the same recipes. Still 60 FPS with modest draw calls.
- **The choices are remembered:** the journal's decisions, the save and the final objective all keep where Ada went, ready for chapter three.

**What's weak:**
- **The watcher is only a warning.** Nothing happens if he sees you go to Ada; "don't be followed" is a mood, not a mechanic.
- **Ada only appears during her scene,** and after the choice she simply isn't there. Nobody on the wharf reacts afterwards.
- **The test runs teleport between people.** They prove the story logic, not how easy the places are to find on foot. The Mary Ellen's knocking spot (on the quay edge in front of the cabin) and Hale behind the crates are worth checking by walking.
- **The phone hasn't seen any of 0.7 yet.**

**Recommended next step:** upload 0.7, then your phone check. After that, either **chapter three** (following on from where Ada went, with the book of names and dates that haven't happened yet as the hook) or **a short polish round** (the watcher reacting to you, people reacting to the ending, walking checks). **Your call.** → **Owner's decision (2026-12-07): the polish round first (section 17); the upload waits.**

---

## 17. Prototype 0.8 plan: "Polish, part three" (planned 2026-12-07 at the owner's request)

**Goal:** make chapter two feel finished before chapter three. The watcher becomes a real danger, the world notices what you did with Ada, and the new places are easy to find on foot. No new places; same rules as before.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **The watcher watches** | He walks slowly along the quay and turns to look at the barges. If he can see you when you knock on the Mary Ellen, he's seen where Ada is, and the journal, the ending card and the save remember it. Ways round it: wait until his back is turned, **ask Hale to draw him off** (if Hale is on your side), or **pay Pip** to make a distraction. | Knock while he's looking: "seen". Knock behind his back, or after Hale or Pip: "not seen". Each is recorded and survives a reload. |
| 2 | **After Ada** ✅ | The world reacts to your choice. **Nell:** Ada is with Nell at her lamp in the street, and both have a line. **Hale:** the cabin is empty and Pip misses her. **Police:** the constable has a line about her statement. Mrs. Rook, Marr and Pip get new lines after the ending, and so does the watcher if he's seen you. | One run per choice: the right people in the right places, with the right lines. |
| 3 | **Easy to find on foot** ✅ | Walk (not teleport) to every new person and door: Pip, Hale behind the crates, the knocking spot, the pub door, the stairs. Fix anything awkward (blocked paths, markers hidden behind things, ranges too small). | Each one reached by walking from the stairs, with notes on anything changed. |
| 4 ✅ | **0.8 test pass** | PC speed and draw calls, labels to 0.8, upload, your phone check, a short evaluation. (Playing both paths from a new game was dropped at the owner's request: from now on, test passes don't replay the paths.) | Decide: chapter three next. |

---

## 18. Prototype 0.8 test pass and evaluation (task 4, 2026-12-07)

### PC checklist: checked by Claude (local test page)
- [x] **Each new feature was checked in its own task** (1–3): the watcher's sight and both distractions, one run per ending for Ada, and walking to every new spot. **Not done:** a full replay of both paths from a new game. The owner dropped it to save time and tokens.
- [x] **Performance (dev PC, 2.5 s in each place, from a new game):** 60 FPS, worst single frame 18–19 ms. Draw calls: street 17 (looking down the pavement), Cutter's Wharf 25 (up from 21, with the watcher walking), Lantern & Oar 15. All under the 35 target. The street with Ada at the lamp (Nell ending) wasn't measured; she's one more person, a few draw calls at most. The other rooms are unchanged since 0.7.
- [x] **Labels:** the corner label and the browser tab say Prototype 0.8.
- [x] **Type check and online build:** passed on GitHub (build #23 for the game code, #25 for the last upload; #24 was cancelled only because #25 replaced it). The play link loads Prototype 0.8 with no console errors (checked in Claude's browser).
- [x] No errors on the test page. (Its earlier progress was put back afterwards.)

### Phone: checked by the owner (iPhone, home-screen app, landscape, 2026-12-07): "all good and tested"
- [x] **On the wharf:** watch the gentleman walk, and try knocking behind his back or after asking Hale or Pip for help.
- [x] **After the ending:** talk to people again (Pip, Mrs. Rook, Nell; and Ada at the lamp if you took her to Nell).
- [x] **Your existing save** should carry on.

### Evaluation
**What works:**
- **Chapter two now has a real risk:** the watcher can see you, there are three ways round him, and whether he saw is saved for chapter three.
- **The world remembers the ending:** Ada at Nell's lamp or gone, the empty or wrecked cabin, and new lines from eight people.
- **Every new spot is easy to reach on foot,** and speed is unchanged (60 FPS).

**What's weak:**
- **Seen or not only changes words so far.** Its real consequences wait for chapter three.
- **Paths aren't replayed from a new game any more,** so a bug that only shows up across a whole run could slip through until you play it.
- **The phone hasn't seen 0.7 or 0.8 yet.**

**Recommended next step:** upload 0.8, then your phone check, then **chapter three**, following on from where Ada went, whether the watcher saw, and the book of names with dates that haven't happened yet.

---

## 19. Prototype 0.9 plan: "The book of names" (chapter three, approved by the owner 2026-12-07 with the default answers)

**Goal:** finish the mission. Chapter three takes you into the house on Commercial Street that Ada described, to the room with the mark and the book of names. **The three ways chapter two can end lead to three different ways in, all to the same house.** Whether the watcher saw you decides what's waiting upstairs. A last choice about the book ends **The Missing Witness**, with a card summing up your decisions: the first small version of the brief's "living timeline". Same rules: everything made in code, reusing what we have, light enough for the phone.

**The story, in short:**
- **Same night, a little later.** The book has to be found before THE LEGACY moves it. Keeping it night means no new lighting.
- **The way in depends on where Ada went.** Ada cleaned at the house, so she knows the servants' door.
  - **With Nell:** Ada, at the lamp, gives you the back-door key she kept, and tells you which stair creaks.
  - **With Hale:** Ada is gone, but Pip brings a message Hale sent back up the river with a lighterman: the house, the door and where the key is hidden.
  - **With the police:** the constable has read her statement. The inspector has done nothing ("orders from above"), so he gives you the address himself and says he'll keep his beat at the corner.
- **The house:** a side door at the north end of the street ("through to Commercial Street"). Inside are two rooms: the **servants' passage and kitchen** (dark, a clue or two about who lives here), and **the room at the top**, with the long table, six chairs, the circle-and-line mark on the wall and **the book**.
- **The book:** names of girls who went missing, with dates beside them. Some dates haven't happened yet.
  - **Ada's own entry depends on what you did:** it is crossed out, or rewritten with a new date, or blank. The book changes when you change history. That's the game's title made visible.
  - One last page carries a date in **2048**, the year of Chronos. It's a hint, not an explanation.
- **Who's waiting:**
  - **If the watcher saw you,** he is sitting at the head of the table when you come in. It's a quiet, polite, frightening conversation. He knows things he shouldn't ("You weren't born yet, were you? Not for a long while."). This is the first real scene with the **Observer** from the brief: the man who looked no older in '88 than in '71. He doesn't fight you; he lets you choose, and he remembers.
  - **If he didn't see you,** the room is empty. Then footsteps sound on the stairs, and you have to decide quickly.
- **The last choice: what to do with the book.**
  - **Take it:** proof for Hale and the newspapers, but THE LEGACY will hunt you.
  - **Tear out the page of names:** you save the girls on it, and leave the rest.
  - **Burn it:** nobody can use it, including you.
  - The journal and the save record it. A **MISSION COMPLETE** card sums up the main decisions (Pike, Hale, Ada, seen or not, the book).

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **The way in** | Chapter three begins after the chapter-two card: a new objective, and the person who gives you the way in (Ada and Nell, Pip with Hale's message, or the constable), with their lines and the key or address. | One quick check per ending: the right person gives the right lead. |
| 2 ✅ | **The house, downstairs** | A new door at the north end of the street, locked until you have the way in. The servants' passage and kitchen, made with the room recipe (range, table, copper pans, a bell board), with a couple of things to examine. | Walk in and out; the door stays shut without the lead. |
| 3 ✅ | **The room at the top** | The top room: long table, six chairs, the mark on the wall, candles, the book on its stand. Moody and lit, and light on draw calls. | Walk round it. 60 FPS, draw calls under 35. |
| 4 ✅ | **The book** | Reading the book page by page. Ada's entry and some lines change with your choices; the 2048 page. Clues in the journal. | Each Ada ending gives its own entry. |
| 5 ✅ | **Who's waiting** | Seen: the Observer at the table, his conversation. Not seen: the empty room and the footsteps. | One check for each. |
| 6 ✅ | **The book's fate and the mission's end** | The three-way choice, the journal decision, the save, and the MISSION COMPLETE card with your decisions listed. | Each choice gives its own card text and survives a reload. |
| 7 ✅ | **0.9 test pass** | Speed and draw calls in the new rooms, labels to 0.9, a short evaluation, upload (when you say so), your phone check. Paths are not replayed (your rule). | Decide what comes after the first mission. |

**Questions for you (answered 2026-12-07: all defaults):**
1. **Same night (default), or the next morning?** The morning would need new daylight for the street and the wharf: nicer, but a whole extra task.
2. **The Observer's scene:** OK to show him properly here (default), or keep him a mystery for later missions?
3. **The 2048 page:** OK as a small hint at Chronos (default), or too early?
4. **Is this the end of the first mission (default),** with a MISSION COMPLETE card, or should it carry on?

**Names and details are suggestions;** any can be changed before we build them.

---

## 20. Prototype 0.9 test pass and evaluation (task 7, 2026-12-07)

### PC checklist: checked by Claude (local test page)
- [x] **Each new feature was checked in its own task** (1–6), from test saves: each way in for each ending; the gate and the kitchen; the stairs and the room; Ada's three book entries; the Observer (seen) and the footsteps (not seen); two of the three book choices played, then a reload. **Not done:** a full replay of both paths from a new game (your rule).
- [x] **Performance (dev PC, 2 s, window in view):** room at the top with the Observer: **60 FPS, 18 draw calls**. Kitchen (task 2): 60 FPS, 15 draw calls. Without the Observer, the top room is 12–14. All under the 35 target. The street, wharf and other rooms are unchanged since 0.8 (the passage gate adds a few small pieces to the street).
- [x] **Labels:** the corner label and the browser tab say Prototype 0.9.
- [x] **The MISSION COMPLETE card at iPhone-landscape size (844 × 390, in Claude's browser):** it fits, with the five decisions listed. With the PC text sizes it needs a small scroll to reach the button; the phone uses smaller text, so it should fit better there. Not seen on a real phone.
- [x] **Type check and online build:** passed on GitHub (build #27; #26 was cancelled only because #27 replaced it). The play link loads Prototype 0.9 with no console errors (checked in Claude's browser).
- [x] No errors on the test page. (Its earlier progress was put back afterwards.)

### Phone: checked by the owner (iPhone, home-screen app, landscape, 2026-12-07): "looks good"
- [x] **Your existing save** should carry on: after chapter two's card, a new objective tells you who has the way in.
- [x] **Play chapter three:** get the lead, go through the passage gate, the kitchen, the back stairs, the room, the book, and your choice.
- [x] **The MISSION COMPLETE card:** can you read it and tap CONTINUE EXPLORING?
- [x] **Speed** in the room at the top (candles, the fire, the Observer if he saw you).

### Evaluation
**What works:**
- **The first mission has an ending.** The Missing Witness can be played from the newspaper office to the MISSION COMPLETE card, and the card sums up five decisions from all three chapters.
- **Choices carry forward:** where Ada went changes who gives you the way in, what the Observer says, and Ada's entry in the book. Being seen at the barge changes the whole last scene (the Observer, or the footsteps). Lying to Pike in chapter one still shows up in the book.
- **The book makes the title visible:** Ada's line is in fresh ink, changed by what you did, and the 2048 page hints at Chronos without explaining it.
- **Light on the phone:** the new rooms are 12–18 draw calls.

**What's weak:**
- **The Observer stands rather than sits.** The figures have no sitting pose yet.
- **The book stays on its stand** after you take or burn it.
- **The footsteps are only text;** there's no sound for them.
- **Chapter three has never been played from start to finish,** only in pieces from test saves. Your phone run will be the first full playthrough.
- **The bright yellow fire** in the top room looks like a block close up.

**Recommended next step:** upload 0.9, then your phone check. After that, decide what comes after the first mission. Options: (a) a polish pass on what's weak above (a sitting pose, the book disappearing, footsteps sound, the fire); (b) the brief's next big pieces, such as Chronos HQ in 2048 and the first time jump; (c) a second mission in another period. The brief says to evaluate before the wider campaign, so (a) and then a go / no-go look at the brief's checklist would be the careful order.

**Owner's decision (2026-12-07):** (b), Chronos HQ in 2048. Plan in section 21.

---

## 21. Prototype 1.0 plan: "Chronos" (headquarters, 2048, and the first jump; approved by the owner 2026-12-07 with the default answers)

**Goal:** give the game its frame. In the brief, Chronos is a future organisation (2048) that sends people back in time, and its headquarters is **the player's hub**. So far the game starts and ends in 1888 with no explanation of who you are. 1.0 adds:
- **Chronos HQ**, a small, clean, cold place, the opposite of foggy Whitechapel.
- **The jump** to 1888, and back.
- **A debrief that reacts to what you did.**
- **The first small version of the living timeline.**

It also plants the brief's big question: Chronos may not be what it seems. Same rules: everything made in code, light enough for the phone.

**The story, in short:**
- **2048, Chronos HQ, London.** You are one of Chronos's travellers. **Dr. Evelyn Shaw**, who runs the programme, briefs you. An anomaly has turned up in the records of 1888: witnesses to something in Whitechapel vanish from history, and a symbol (the circle and the line) keeps turning up beside them. Your job is to find out what happened, and not to change more than you must.
- **Professor Arthur Hayes**, the historian, catches you before the jump: "Every question you ask back there is a pebble in a pond. Ask fewer." He's uneasy about the whole programme.
- **The jump:** you step into the ring in the jump chamber. Light, a roar, white, and then you're in the fog at the end of the street in 1888. The mission plays exactly as it does now.
- **Coming back:** after MISSION COMPLETE, a new objective sends you back to where you arrived. The jump home brings you to the chamber.
- **The debrief:**
  - Shaw asks what you found, and her reaction depends on your decisions (Ada, the book, whether you were seen).
  - Hayes asks the uncomfortable question the brief is built on: if you saved those girls, who decided they should be saved?
  - If you saw the 2048 page, Shaw goes very quiet, and asks you to **leave it out of your report**. It's your first choice about Chronos itself: report it, or leave it out.
- **The timeline wall:** a big screen at HQ shows 1888 as the first point on a line. Under it are your decisions and "what the records say now": short lines, for example about Ada's life after 1888, or the book. Also the brief's five measures (political stability, technology, public freedom, global conflict, Chronos influence) as simple bars, nudged a little by what you did. All of it is clearly the game's own alternate history, never presented as real.

**Chronos HQ** is one compact hub, made with the room recipe and new cold materials (white panels, steel, blue-white light), split into a few areas:
- **The jump chamber:** the ring, on a raised platform with a control desk.
- **The atrium:** a tall window over a 2048 London skyline, built in code, out in the night.
- **Shaw's office**, and **Hayes's archive**, which is full of old books, something from every century.
- **The timeline wall.**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **Chronos HQ** | The hub: jump chamber with the ring, atrium with the 2048 skyline, Shaw's office, Hayes's archive, the timeline wall (still blank). New cold materials and lighting. | Walk round it. 60 FPS, draw calls under 35. |
| 2 ✅ | **Shaw, Hayes and the 2048 look** | The two of them as code-built figures in 2048 clothes, plus a technician at the desk. Your own Chronos clothes at HQ, changing into the 1888 coat and hat for the jump (see question 2). | Look at them; check speed with everyone in. |
| 3 ✅ | **The briefing and the jump** | New games start at HQ: Shaw's briefing, Hayes's warning, the ring, a jump effect made in code, and arriving in 1888 with the first objective. | One new game from HQ to the street. |
| 4 ✅ | **The way home and the debrief** | After MISSION COMPLETE: "return to where you arrived", the jump home, Shaw's debrief by your decisions, Hayes's question, the 2048-page choice. Existing saves: if you've already finished, the way home is waiting; if you're mid-mission, you carry on as now. | One check per Ada ending for Shaw's lines; an old finished save gets the way home. |
| 5 ✅ | **The timeline wall** | The first living timeline: the 1888 point, your decisions, "what the records say now", the five measures as bars. Readable on the phone. | Each book choice changes its lines; the bars move. |
| 6 ✅ | **1.0 test pass** | Speed and draw calls at HQ, labels to 1.0, a short evaluation, upload (when you say so), your phone check. Paths are not replayed (your rule). | Then the go / no-go look at the brief. |

**Questions for you (answered 2026-12-07: all defaults):**
1. **Where the game starts: new games start at HQ (default),** with the briefing and the jump; or keep starting in the 1888 street and visit HQ only after the mission?
2. **Clothes: a grey Chronos uniform at HQ, changing into the 1888 coat and hat before the jump (default).** That needs a second outfit for your character. Or the same clothes in both places?
3. **The first hint about Chronos: Shaw asks you to leave the 2048 page out of your report (default).** Or keep Chronos clearly on your side for now?
4. **The timeline: text lines and the five measures as bars (default),** or text lines only for now?
5. **The name: "Prototype 1.0" (default),** because it closes the first full loop (HQ, jump, mission, debrief). Or carry on as 0.10?

**Names and details are suggestions;** any can be changed before we build them.

---

## 22. Prototype 1.0 test pass and evaluation (task 6, 2026-12-08)

**PC check (Claude's built-in browser), one fresh new game:**
- The labels say "Prototype 1.0" (the page title and the top-left brand).
- The new game starts at HQ ("CHRONOS · LONDON · 2048") in the uniform. **60 FPS at HQ (worst frame 19 ms).**
- The timeline wall before the mission: "Nothing has changed yet", with the five bars.
- Shaw's briefing (five pages), then the ring: arrived in the street in 1888 with the first objective ("Ask the locals…", 0 of 2). **60 FPS in the street (worst frame 29 ms).**
- The test page's own older save (mid chapter one, in the Red Lion) still loads where it was, with no HQ objectives.
- No new errors. (Four old errors in the browser's log came from a page load in an earlier session; the code they point to no longer exists.)
- **Checked in tasks 3–5 and not repeated (your rule):** Hayes and the technician, the jump home, Shaw's debrief and the 2048-page choice, Hayes's question, the timeline card with a finished save, and the card at phone size.
- **Never played:** the debrief and timeline lines for the other endings (Ada with Nell, taking or burning the book, "leave it out"). They're written and use the same code as the ones that were played.
- **Not checked by Claude:** sound (the jump), and the real phone. **Your phone check is needed after the upload.**
- **The build check:** there's no Node on this PC, so the strict TypeScript check only runs on GitHub when it's uploaded. The new code was read through by hand for type errors.

**Evaluation:**
- **What 1.0 gives the game:** its frame. You now know who you are (a Chronos traveller), why you're in 1888, and you come home to a debrief and a wall that shows what changed. The first mission is a full loop: HQ, the jump, the mission, home, the debrief, the timeline.
- **The brief's big question is planted:** the 2048 page, Shaw asking you to hide it, Hayes asking who decided the girls should be saved, and a report "opened twice before you had finished writing it".
- **Speed:** HQ is the lightest place in the game (60 FPS, under 35 draw calls even at the timeline wall).
- **Weak spots to know about:**
  - The jump effect is a white screen and a glow, which is simple.
  - The measures move only a few points, so the bars on the wall change only a little (the numbers on the card are clearer).
  - The timeline card needs a short scroll on the phone to reach CLOSE.
  - Coming back to Whitechapel after the mission is allowed, but nothing new happens there yet.
- **Recommendation: Go.** Upload 1.0, then your phone check. After that, the natural next step is the second mission (a new jump from HQ to another time), using the hub as it is now.

**Owner's phone check (2026-12-08):** "looks good". **Owner's decision:** next is **Polish, part four** (section 23), built as a **whole milestone**: once the plan is approved, all the tasks are built in one go, with a stop only for the test pass and the upload.

---

## 23. Prototype 1.1 plan: "Polish, part four" (approved 2026-12-08 with the default answers; tasks 1–5 done, see section 24)

**Goal:** make what 1.0 added feel finished, using the weak spots from the 1.0 evaluation (section 22). No new mission. Same rules: everything made in code, light enough for the phone.

**How it's built (the owner's choice):** after you approve this plan, Claude builds tasks 1–4 one after the other without stopping, with one focused check per task, then stops at task 5 with the results and asks before uploading.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **A better jump** | At HQ: a second, inner ring that spins faster and faster as it fires, and a column of light rising from the pad around you. On screen: instead of a flat white fade, a bright ring of light that opens from the middle and swallows the picture, then shrinks away on the other side. Arriving in 1888: a moment of thicker fog that clears. Arriving home: the pad glows and fades. The same jump sound, a little longer. | Both jumps, with a picture mid-jump. FPS during the jump. |
| 2 ✅ | **A clearer timeline** | On the card, each measure becomes a bar that grows left or right from the middle (where history stood): blue to the right for "up", amber to the left for "down". The change is drawn larger, so +3 and −3 are easy to tell apart. On the wall, the bars do the same (from the midline, up or down). | One finished save: the bars match the numbers. |
| 3 ✅ | **The card fits the phone** | At phone size, the timeline card (and the MISSION COMPLETE card) fit with no scrolling: tighter spacing and text, and the CLOSE button always visible at the bottom. | Pictures at 844 × 390 of both cards. |
| 4 ✅ | **Whitechapel after the mission** | If you go back after the mission, the street knows what happened. Five people get a new line depending on what you did with the book (and a few on where Ada went): Nell, the constable, the costermonger, Pike at the Gazette, and the barman at the Red Lion. A short notice when you arrive: what the street is talking about. | One finished save, walk to the five. |
| 5 ✅ | **1.1 test pass** | PC check, labels to 1.1, a short evaluation, upload (when you say so), your phone check. Paths are not replayed (your rule). | |

**Questions for you (defaults in bold):**
1. **The jump: spinning ring, light column and the opening ring of light on screen (default),** or keep it simpler (just the spinning ring)?
2. **The timeline bars: grow left/right from the middle, blue up and amber down (default),** or keep full bars and only make the numbers bigger?
3. **Whitechapel after the mission: five people with new lines and an arrival notice (default),** or also a small new scene (for example Ada or Hale, depending on your choices)? A scene would add a day of work.
4. **The name: "Prototype 1.1" (default).**

**Owner's answer (2026-12-08):** approved with the defaults. Built in one go, as asked.

---

## 24. Prototype 1.1 test pass and evaluation (task 5, 2026-12-08)

**What was built and checked on PC (Claude's built-in browser), one focused check per task:**
- **Task 1, a better jump.** A ring of eight short glowing bars inside the ring turns slowly all the time and spins up as the jump fires; a soft column of light rises from the pad; on screen, a ring of white light opens from the middle and swallows the picture, then shrinks away on the other side. Arriving in 1888, the fog starts four times as thick and clears over 2.5 seconds (measured: 0.192 down to the normal 0.048). Arriving home, the pad and the Chronos lights glow and fade, and the inner ring slows down. The jump sound has a longer tail. **Pictures taken mid-jump. 60 FPS on average during the whole jump and arrival.** One problem found and fixed: arriving home, the camera ended up inside the column of light, so the column now only rises when you leave.
- **Task 2, a clearer timeline.** On the card, each measure grows from the middle line (where history stood): blue to the right for up, amber to the left for down, 6% of the bar per point. On the wall, the bars grow up or down from the midline (8 cm per point), amber for down. Checked with a save that has up, down and no change: the card matched the numbers (+2, −2, +3, +2, ·). The wall's bars were too small at first and were doubled.
- **Task 3, the cards fit the phone.** On short screens (under 430 px high), the cards are tighter, and the button sticks to the bottom if anything is still too long. At 844 × 390: the timeline card and the MISSION COMPLETE card both fit with no scrolling (pictures taken). This now works for any short screen, not only touch screens.
- **Task 4, Whitechapel after the mission.** After the book's fate is decided, five people have new lines when you talk to them again: the fruit seller, the constable, Pike and the Red Lion's barman react to what you did with the book; Nell reacts to where Ada went. The constable adds a line on the police ending, and Pike one on the lie path. Coming back to 1888 after the mission, the arrival notice says what the street is talking about. Checked with the burned-book, Ada-with-Hale save: the notice, the fruit seller in person, and the other four lines.
- **Task 5:** labels changed to Prototype 1.1. A fresh new game starts at HQ with the right objective, 60 FPS (worst frame 19 ms), and the inner ring turns at rest. The test page's own save was put back. No new errors.

**Not checked:** the after-mission lines for taking or tearing the book and for the other Ada endings (written, same code as the ones checked); the jump sound; the real phone; the build's type check (no Node on this PC; it runs on GitHub at upload).

**Evaluation:**
- The four weak spots from the 1.0 evaluation are dealt with: the jump has a real moment to it, the timeline shows direction at a glance, the cards fit the phone, and Whitechapel is no longer silent after the mission.
- Speed is unchanged (60 FPS at HQ and during the jump).
- **The whole-milestone way of working went well:** four tasks built and checked in one run, with two small problems found and fixed along the way (the camera inside the column of light, and bars too small to see).
- **Recommendation: Go.** Upload 1.1 when you say so, then your phone check (mostly the jump and the cards). After that, the natural next step is still the second mission.

**Owner's phone check (2026-12-08):** "check is good". **Owner's decision:** next is the **second mission, in Paris, 1889** (section 25).

---

## 25. Prototype 1.2 plan: "Paris, 1889" (the second mission, chapter one; approved by the owner 2026-12-08 with the default answers; tasks 1–5 done ✅, see section 26)

**Goal:** prove the hub works for more than one mission. A new jump from HQ to a new city and year, with its own people, mystery and first choice. Like mission one, the second mission grows over several prototypes; **1.2 is its first chapter**. Same rules: everything made in code (no asset packs), light enough for the phone, the people and story are the game's own (the real exhibition and tower are only the backdrop).

**The story, in short:**
- **The anomaly.** Since Whitechapel, the circle and the line have turned up in the records of the next spring: Paris, May 1889, the great exhibition on the Champ de Mars, under the brand-new iron tower. A small pavilion is listed for an exhibitor nobody can trace, **the Société de l'Héritage** (THE LEGACY, in French). What it showed is missing from every catalogue. And the young engineer who built it, **Mademoiselle Céleste Vautrin**, vanishes from the record the week the exhibition opens.
- **Your job:** find out what the Société showed the world, and what happened to Céleste, without changing more than you must.
- **Who you meet in chapter one** (names are suggestions): a lamplighter who is losing his job to the new electric lights, a flower seller who sees everyone go by, a guard at the pavilion gates, a café owner, and a journalist from Le Figaro who smells a story, plus Céleste's landlady or brother as the first lead.
- **The first choice** (like Pike in Whitechapel): how you get past the pavilion guard, by the truth, a bribe, or a lie about who you are. It changes who helps you later, and goes in the journal.
- **Echoes of Whitechapel:** if THE LEGACY's man saw you at the barge, someone in Paris knows your face. And what you did with the book of names gets one line (if you took it, the Société is looking for it).

**What 1.2 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Two missions in the game** | The journal, objectives, save and mission cards learn about a second mission (until now there was only "The Missing Witness"). Mission one's last objective is completed by the new briefing. Old saves keep working. | An old finished save: mission one is still complete, and mission two begins. |
| 2 | **The Paris briefing and the ring** | Shaw's new briefing (by what happened in Whitechapel), a word from Hayes, and the technician now asks **where to**: Paris 1889, or back to Whitechapel 1888. Arriving in Paris uses the 1.1 jump. A new outfit for Paris (a lighter coat and hat). | The briefing, then a jump to each city. |
| 3 | **The Champ de Mars** | A new outdoor area: a wide avenue of exhibition pavilions with flags and glass, chestnut trees, benches, gas lamps and a few new electric arc lamps, a café terrace, and the iron tower rising at the end of the avenue (a code-built lattice, seen from below; you can't climb it in 1.2). A warm spring evening: a pink-gold sky, little fog. The Société's small pavilion, closed and guarded. | Walk it end to end; FPS at the busiest spot; draw calls. |
| 4 | **The people of Paris** | 5–6 new people in 1889 Paris clothes (bustle dresses, straw boaters, workmen's caps, a guard's uniform), with their lines and clues. | Look at them; speed with everyone in. |
| 5 | **Chapter one's story** | The objectives from arriving to getting into the Société's pavilion: who Céleste is, where she lived, what the guard will take. The first choice and its consequence. An END OF CHAPTER ONE card for Paris. | Each answer of the choice gives its own path to the pavilion door. |
| 6 | **1.2 test pass** | PC check, labels to 1.2, a short evaluation, upload (when you say so), your phone check. Paths are not replayed (your rule). | |

**How it's built (your choice):** after you approve this plan, tasks 1–5 are built in one go, with one focused check each, then a stop at task 6 with the results, before any upload. It's a larger milestone than 1.1 (closer to a whole Whitechapel chapter), so it will take longer.

**Questions for you (defaults in bold):**
1. **The mission's name: "The Impossible Machine" (default),** or another title?
2. **The ring: the technician asks where to (Paris or Whitechapel) (default),** or Paris only once the first mission is done?
3. **The tower: seen from the avenue, built in code, not climbable in 1.2 (default).** Climbing it could come in a later chapter.
4. **Language: everyone speaks English, with a little French in names, signs and greetings (default),** or more French in the lines?
5. **The name: "Prototype 1.2" (default).**

**Owner's answer (2026-12-08):** approved with the defaults, to be built in one go.

---

## 26. Prototype 1.2 test pass and evaluation (task 6, 2026-12-08)

**What was built and checked on PC (Claude's built-in browser), one focused check per task:**
- **Task 1 ✅, two missions in the game.** Each objective now says which mission it belongs to, and the objective box and the journal show that mission's name. Mission one's last objective now reads "…And Dr. Shaw has something new for you" and is completed by the new briefing; mission two's objectives follow it. **Checked:** a finished mission-one save showed THE MISSING WITNESS and that objective; after Shaw's new briefing the box switched to THE IMPOSSIBLE MACHINE. An older save in the middle of mission one still showed its own objective (the lodging house).
- **Task 2 ✅, the Paris briefing and the ring.** Shaw's new briefing (Céleste Vautrin, the Société de l'Héritage, and one line that depends on whether you hid or reported the 2048 page); a word from Hayes ("a franc opens more doors than a lie…"); and the ring now goes through the technician, who asks **where to: Paris, Whitechapel, or not yet**. A new Paris outfit: a short fawn coat, a pale shirt, a straw boater and the gold scarf. **Checked:** the briefing's six pages, the question and its three answers, the jump to Paris (the 1.1 jump, with the haze clearing), the outfit, and the objective moving on.
- **Task 3 ✅, the Champ de Mars** (new `src/paris.ts`). A gravel promenade between two rows of chestnut trees in blossom, lawns, benches, gas lamps, electric arc lamps (cold white glow), a green poster column; pavilions on both sides with glass bays, cornices, flags and domes; the Café de la Tour with its red and white awning and marble tables; the Société's small green pavilion with gold trim, its windows lit cold white, THE LEGACY's mark in its pediment; the great glass hall of machines behind you; and **the iron tower** at the end of the avenue: four curved legs with cross-bracing, the great arches, three floors with rows of lamps, a lantern and a beacon. A painted evening sky (gold at the horizon, pink, lilac, blue overhead, brightest behind you), long pink clouds and a light warm haze. **Checked:** pictures from the arrival point, the Société's door and the café terrace; **60 FPS, 72 draw calls** at the arrival point (Whitechapel's street is about 50). Two problems found and fixed: at the normal camera angle the tower was hidden behind the tree tops, a lamp and a banner (trees moved out and raised, the arc lamps moved to the sides, the banner moved behind you, and **the camera now looks up the avenue when you arrive in Paris**), and the blossom looked like eggs (now small white candles).
- **Task 4 ✅, the people of Paris.** Six people: Père Anselme the lamplighter, Margot the flower seller, Madame Fleury at the café, Lucien Bréval of Le Figaro, Jules Vautrin (Céleste's brother, a riveter on the tower) and Gaston the Société's guard, plus a couple looking at the tower. New clothes made in code: **bustle dresses, straw boaters, the guard's kepi** (and red trousers). **Checked:** pictures of the guard, the café owner and the couple.
- **Task 5 ✅, chapter one's story** (new `src/paris-story.ts`). Ask two locals → find Jules → get past Gaston (**the first choice: the truth, a gold coin, or a lie** that you're an inspector) → go in → search the empty pavilion (a ring of sawn-off bolts round a scorched circle, like the Chronos ring; a torn blueprint signed C. Vautrin: "It isn't a steam engine") → **END OF CHAPTER ONE** card, under the mission's own name. Echoes of Whitechapel: if THE LEGACY's man saw you at the barge, Gaston says a gentleman in grey left word to expect your face (and the card says so); the journalist has one line for what you did with the book. **Checked:** the whole path with the truth answer and a "seen" save: every objective, the choice saved as a decision, the clue, the card's text and list. The pavilion was too dark at first and was brightened.
- **Task 6:** labels changed to Prototype 1.2. Going home from Paris (arrive at HQ in the uniform), then the ring asks "Paris again, or Whitechapel?", and Whitechapel still works (1888 clothes, the street's news). The test page's own save was put back. No new errors.

**Not checked:** the bribe and lie answers and the "not seen" lines (written, same code as the ones checked); the Paris card on a short phone screen (it's shorter than the MISSION COMPLETE card, which fits); the real phone, where Paris is the heaviest place so far; the build's type check (no Node on this PC; it runs on GitHub at upload).

**Evaluation:**
- The hub now works for more than one mission: one journal, two missions in order, a ring that asks where to, and old saves unaffected.
- Paris looks clearly different from London: warm light and haze instead of fog, open sky, spring colour, and the tower. It costs more to draw (72 draw calls against about 50), still 60 FPS on PC. **The phone check matters most in Paris.**
- The chapter is shorter than Whitechapel's chapter one (one choice, one place to get into), which suits a first chapter; the choice's consequences are set up for chapter two.
- **Recommendation: Go.** Upload 1.2 when you say so, then your phone check (mostly Paris: speed, the tower, the card).

---

## 27. Prototype 1.3 plan: "The view from the tower" (the second mission, chapter two; approved by the owner 2026-12-08 with the default answers; tasks 1–5 done ✅, see section 28)

**Goal:** finish the Paris mission's middle. Chapter one asked "where is Céleste?"; chapter two answers it, and the guard's choice from chapter one starts to matter. Same rules: everything made in code, light enough for the phone, one focused check per task, paths not replayed.

**The story, in short:**
- **The fake letter.** Céleste's "Gone to Lyon" letter spelt the family name wrong on purpose. In her room, with her notebooks beside it, the wrong letters spell a place: a message for Jules. It points **up the tower**, where Jules works and where nobody from the Société would look.
- **Gaston's choice pays off** (each answer gives its own way forward, all three reach the end):
  - **The truth:** Gaston becomes an ally. He tells you what he saw on Monday night: no one came out, but at 1 a.m. a covered cart left with something heavy, and two men in grey. And he gives you Céleste's room key, which she left with him.
  - **The bribe:** Gaston sold your face as well as his silence. The man in grey is waiting on the avenue when you come out, and is in the way at Céleste's door. You get into her room by the landlady (a small extra step).
  - **The lie:** a real Commission inspector turns up asking for "his colleague". Lucien the journalist covers for you, and he now wants the story in return.
- **The man in grey.** THE LEGACY's agent from Whitechapel, seen at last: polite, English, always one step behind you. He doesn't fight; he warns. (Only met if Whitechapel's "seen" or the bribe put him on your trail; otherwise you see him from a distance.)
- **The tower's first floor.** At night, after closing, Jules takes you up the workmen's stairs. The deck at 57 metres, with the lights of the exhibition below. Céleste is hiding there among the riveters' huts.
- **The second choice in Paris:** what you tell Céleste. **The truth** (you come from 2048, and her machine works), **a half-truth** (you're an investigator from London, tracking THE LEGACY), or **nothing** (you only ask questions). It changes what she tells you about the machine, what she does in chapter three, and goes in the journal.
- **Night falls.** When you come out of the pavilion, the evening turns to night: dark blue sky, the arc lamps and the tower's lamps come into their own.

**What 1.3 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Night on the Champ de Mars** | After the pavilion the sky, light and haze turn to night (a new "night" mood for Paris, saved with the game). Brighter lamps, lit windows, the tower's floors lit up. People move to their night places; a few go home. | Pictures before and after; FPS and draw calls at the arrival point. |
| 2 | **Céleste's room** | A new small room (a garret near the Champ de Mars): a bed, a desk with violets going dry, notebooks of rings and figures, a window onto the tower. The fake letter becomes a little puzzle: the wrong letters, spelt out, give the place. | Read the letter and find the answer. |
| 3 | **Gaston's three ways** | The truth / bribe / lie answers from chapter one each give their own steps to Céleste's room (the key from Gaston; the landlady while the man in grey watches; the inspector and Lucien). | Each answer reaches the room (checked with test saves, not replayed by hand). |
| ✅ 4 | **New people** | The man in grey (THE LEGACY's agent), the real Commission inspector, Céleste's landlady, a tower foreman, and **Céleste herself** in a riveter's jacket. | Look at them; speed with everyone in. |
| 5 | **The tower's first floor, and chapter two's story** | A new small area: the first floor's deck, railings and girders, the huts, and the view down the lit avenue (built in code, kept light: the city below is lights and shapes, not buildings). The climb with Jules, Céleste, the second choice and its replies, an END OF CHAPTER TWO card. Hayes's ticket: pick up an exhibition ticket for him (a small touch at home). | The whole chapter with one answer; FPS on the deck. |
| 6 | **1.3 test pass** | PC check, labels to 1.3, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, with one focused check each, then a stop at task 6 with the results, before any upload. About the size of 1.2.

**Questions for you (defaults in bold):**
1. **Céleste is found at the end of chapter two (default),** or keep her hidden until chapter three?
2. **The second choice is what you tell Céleste: the truth, a half-truth, or nothing (default),** or another choice (for example, whether to give Lucien the story for Le Figaro)?
3. **Night falls after the pavilion (default),** or keep the evening as it is (cheaper on the phone)?
4. **The tower: the first floor only (default).** The top could come in chapter three.
5. **The name: "Prototype 1.3" (default).**

**Owner's answer (2026-12-08):** approved with the defaults, to be built in one go.

---

## 28. Prototype 1.3 test pass and evaluation (task 6, 2026-12-08)

**What was built and checked on PC (Claude's built-in browser), one focused check per task, with test saves set at the end of chapter one (one per answer to Gaston):**
- **Task 1 ✅, night on the Champ de Mars.** Once you've searched the Société's pavilion, the avenue is at night: a dark blue sky with a faint warm glow low down, stars and a moon (up and to the left of the tower), dark blue clouds, a thin blue haze, moonlight instead of the evening sun, brighter gas and arc lamps, the pavilions' glass lit warm from inside, and glowing lamps along the tower's three floors. Nothing new to save: night follows from the story. Arriving by the ring at night has its own line. **Checked:** pictures from the arrival point and by the new gate; the scene draws 77 meshes (72 in the evening); one frame takes about 1 ms to prepare on PC. The night was too bright at first (it read as dusk) and was made darker. **Not measured:** frames per second (the test browser held frames back during this test, so the counter read 2; the frame time above shows the game itself isn't the cause; your phone check will tell).
- **Task 2 ✅, Céleste's room** (new `src/paris-tower.ts`). A garret off the Avenue de Suffren: a sloping roof, an iron bed, the desk under the window (the lit tower outside), notebooks, the letter, violets going dry, drawings of rings on the wall, a washstand with her exhibitor's card. Reached by a new gate between the pavilions on the left of the avenue. **The letter's puzzle:** "Dear Jnles, Koss maman for me… the Sociéré… Céleste Vaudrin." The four wrong letters spell NORD (the tower's north pillar, Jules's). You pick an answer; a wrong one is gently corrected, so nobody gets stuck, and it isn't written down as a decision. **Checked:** the room's picture (it was too small for the camera at first and was made bigger), the puzzle with a wrong answer, the notebook and the card.
- **Task 3 ✅, Gaston's three ways.** The truth: Gaston tells you about the cart at one in the morning and gives you Céleste's key. The bribe: Gaston won't talk ("I've been paid to"); the man in grey warns you; then Madame Roux lets you up, because he wanted in. The lie: the real inspector, Dufresne, calls your bluff; Lucien Bréval covers for you and wants the whole story in return; then Madame Roux lets you up for Lucien's sake. Each step has its own objective text. **Checked:** all three, by script, from a test save to Céleste's room (the "not yet" lines on the way included).
- **Task 4 ✅, new people.** The man in grey (the same man as on the wharf: near the gate if he's on your trail, otherwise far off beyond the works hoarding, watching), M. Dufresne the inspector (black frock coat and top hat; he leaves after his scene), Madame Roux (black dress, grey shawl), Baptiste the night foreman (leather apron, black beard) and Céleste (a riveter's jacket too big for her, a cap). At night the flower seller and the couple go home, and Jules moves to the workmen's gate. **Checked:** pictures on the avenue and on the tower.
- **Task 5 ✅, the tower's first floor and chapter two's story.** A new place: a deck of planks on iron 57 m up, a railing over the drop, the tower's legs and girders around and above you, three riveters' huts, a forge with glowing coals, girders waiting, the stairs down; and below, Paris at night: the avenue's two lines of lamps down to the glowing Galerie, the pavilions, the Seine with a bridge of lamps, and dark roofs with lit windows to the horizon. Jules takes you up (once you've read the letter); Baptiste knocks for Céleste; **the second choice: what you tell her** (the truth, a half-truth, or nothing), each with its own answers and clue; then **END OF CHAPTER TWO**, whose text depends on both your choices. Céleste's card goes to Hayes at HQ (he keeps it in his pocket). **Checked:** the truth answer to the end card (text and both decisions); Hayes's card scene appears and disappears at the right times. Problems found and fixed: the view from the railing was empty (the camera only drew 150 m ahead; on the tower it now draws 900 m, and what's below is drawn larger than life), the city's windows were hidden inside the buildings, and the stars were too big and in lines.
- **Task 6:** labels changed to Prototype 1.3. The test page's own save was put back. No errors.

**Not checked:** the half-truth and "nothing" answers (written, same code as the one checked); the "seen at the barge" lines of the man in grey (same code as the bribe line); speed on PC and phone (see task 1); the build's type check (no Node on this PC; it runs on GitHub at upload).

**Evaluation:**
- Chapter two answers chapter one's question (where is Céleste?) and makes Gaston's choice matter: three different evenings, one per answer, all reaching the same room.
- Two new places with a different feel: a small warm room, and the first view from height in the game. The tower view is the most expensive thing so far (many small lights, merged into a few meshes); **the phone check matters most on the tower deck.**
- Chapter three is set up: the heart of the machine at the top of the tower, the man in grey, Lucien's story.
- **Recommendation: Go.** Upload 1.3 when you say so, then your phone check (mostly the night avenue and the tower: speed, the view, the card).

---

## 29. Prototype 1.4 plan: "The top of the tower" (the second mission, chapter three, and its end; drafted 2026-12-09, approved with the defaults 2026-12-10, built)

**Goal:** finish the second mission, the way the first one ended: a last climb, a last confrontation, a decision that changes the record, a MISSION COMPLETE card, and a debrief at Chronos where the timeline wall shows what Paris changed. Same rules: everything made in code, light enough for the phone, one focused check per task, paths not replayed.

**The story, in short:**
- **The way up depends on what you told Céleste:**
  - **The truth:** she comes with you. She knows exactly where the heart is: in the lantern at the very top, under the beacon.
  - **The half-truth:** she won't come, but she gives you a test: a line of figures from her notebook. Read right, it says where (a little puzzle like the letter, wrong answers gently corrected).
  - **Nothing:** you find it the hard way. Baptiste the foreman remembers her carrying "a lamp that wasn't a lamp" up to the top on Tuesday night, and the beacon's keeper noticed one of his spare lamps is heavier than the rest.
- **The climb:** from the first floor, up the stairs past the second floor (a short scene: the wind gets up, the lamps of the first floor far below), then the last stretch to the top.
- **The top, at dawn:** a small iron platform 276 m up, a railing, the lantern room with the beacon turning, and all of Paris below in the first grey-pink light. The man in grey is already there, or arrives right behind you:
  - **Gaston's answer echoes:** on the truth, Gaston has warned Baptiste's men, who hold the stairs, so the man in grey comes up alone and late; on the bribe, he's there first, waiting; on the lie, Lucien Bréval has followed you up for his story, notebook in hand.
  - **He talks, he doesn't fight.** He tells you a little of what THE LEGACY wants with a ring in 1889 (and, if you told Céleste the truth, he knows where you come from).
- **The last choice: what to do with the heart of the machine**, a crystal regulator the size of a fist:
  - **Take it to Chronos.** THE LEGACY's ring stays scrap. But Chronos now holds a piece of 1889 that shouldn't exist.
  - **Give it back to Céleste.** It's her work. What she does with it is up to her (and the record shows what she did).
  - **Destroy it.** Smash it on the girders and let the pieces fall. Nobody gets it, and Céleste's work is gone with it.
- **MISSION COMPLETE · THE IMPOSSIBLE MACHINE**: a card with what happened, under your main decisions (Gaston, Céleste, the heart).
- **Back at Chronos:** Shaw's debrief of Paris (one question: what goes in your report), Hayes on Céleste, and **the timeline wall** gains Paris's lines and moves its five measures again.
- **Paris afterwards:** a few people on the avenue have something new to say (like the street's news in 1.1).

**What 1.4 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **The top of the tower** ✅ | A new place: the top platform at dawn, the lantern room and turning beacon, the railing, the spire above, and Paris far below (the 1.3 view, reused and seen from much higher). A dawn sky. The second floor as a short stop on the way up. | Pictures; speed on the platform. |
| 2 | **The way up** ✅ | Three ways to learn where the heart is, one per answer you gave Céleste (Céleste with you; her figures as a puzzle; Baptiste and the beacon's keeper). | Each answer reaches the top (test saves, by script). |
| 3 | **The man in grey, and the last choice** ✅ | The confrontation at the top, with Gaston's answer changing who's there; the heart's fate (take it / give it back / destroy it), each with its own replies. | One full run to the card; the other answers' first lines. |
| 4 | **Mission complete, and home** ✅ | The MISSION COMPLETE card for Paris. Shaw's Paris debrief (with its own report question), Hayes's last word, and the timeline wall with Paris's records and measures. | The card, the debrief and the wall. |
| 5 | **Paris afterwards** ✅ | New lines for some people on the avenue, depending on what you did with the heart; Jules and Céleste. | Two or three conversations. |
| 6 | **1.4 test pass** | PC check, labels to 1.4, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, with one focused check each, then a stop at task 6 with the results, before any upload. About the size of 1.3.

**Questions for you (defaults in bold):**
1. **The second mission ends with 1.4: mission complete, debrief and timeline (default),** or keep it going for another chapter?
2. **The last choice is the heart's fate: take it to Chronos, give it back to Céleste, or destroy it (default),** or another choice?
3. **Dawn at the top (default),** or still night (a little lighter on the phone)?
4. **The man in grey talks but doesn't fight (default)**, like the Observer at the end of mission one.
5. **The name: "Prototype 1.4" (default).**

---

## 30. Prototype 1.4 test pass and evaluation (2026-12-10, on PC)

**What was built:**
- **The top of the tower** (`paris-tower.ts`): a 10 m iron platform 276 m up with a railing, the glass lantern room with its brass door and lamp cases, the beacon turning on its roof (two pale beams), the spire and flag, the stair hatch, and the tower's shaft falling away past the second and first floors. A dawn sky (pink-gold towards the rising sun, blue overhead). Paris below is the same city as from the first floor, at dawn colours. New stairs up on the first floor, past the forge.
- **The second floor** is a stop on the way up, told in the climb's text (not a place you walk around): kept light, as the plan allowed.
- **The three ways up:** the truth (Céleste tells you and climbs with you); the half-truth (her figures, 12·1·14·20·5·18·14 = LANTERN, wrong answers gently corrected); nothing (Baptiste remembers her "lamp that wasn't a lamp", and old Morel the beacon keeper tells you which case).
- **The man in grey at the top:** on the truth he comes up late, torn by Baptiste's men; on the bribe he's waiting there first; on the lie, Lucien follows him up. He talks: a door "to anywhen", THE LEGACY's long piece of work, and (if you told Céleste the truth) he knows about 2048. **The last choice:** keep the heart for Chronos, give it back to Céleste, or smash it.
- **MISSION COMPLETE · THE IMPOSSIBLE MACHINE**, then home: Shaw's Paris debrief (its own report question: everything, or leave Céleste's name out), Hayes's last word (after the card, if you still have it), and the timeline wall with four Paris records and their nudges to the five measures.
- **Paris afterwards:** new lines for the lamplighter, Madame Fleury, Lucien, Madame Roux, Jules and Céleste, by the heart's fate; the man in grey is gone from the avenue; a new arrival notice.
- Labels set to **1.4**.

**Checks on PC (test page):**
- **The truth path, played to the end with the keys:** Céleste → the climb → the top → the lantern room → the man in grey → "give it back" → the MISSION COMPLETE card → jump home → Shaw's debrief ("leave her name out") → Hayes's card, then his last word → the timeline wall. All nine records fit on the card.
- **Bribe + nothing and lie + half-truth, by script with test saves:** who is available and ready at each step (Baptiste, the stairs, the keeper, the lantern room, the man in grey waiting, Lucien at the top), the puzzle's question, the man in grey's first line on each, and the "afterwards" lines for one fate (destroy). All as designed.
- **Pictures:** the platform, Paris below over the railing, the lantern room, the stairs up on the first floor.
- **Speed at the top:** 16 meshes drawn, about 0.3 ms a frame to render on this PC. (The test browser slows its frame rate, so no FPS number here: your phone check is the real one.)

**Fixed during the check:** Paris was hidden under the platform (from 276 m it was too steep to see over the railing), so the city below is spread wider than life and the haze is thinner; the beacon's beams start beyond the railing now, so they don't fill the camera.

**Not checked:** the half-truth puzzle's wrong answers on screen, "keep it" and "smash it" played through (only their lines checked by script), the debrief's "everything" answer, and the phone.

**Recommendation: Go.** Upload 1.4 when you say so, then your phone check (mostly the top of the tower: speed, the view, the beams, the card and the timeline).

---

## 31. Prototype 1.5 plan: "The other traveller" (the third mission, chapter one; drafted 2026-12-10, approved with the defaults 2026-12-10) ✅

**Goal:** start the third mission, the way 1.2 started the second: a new briefing, a new city and year, new people, chapter one's story with one choice, and an END OF CHAPTER ONE card. Same rules: everything made in code, light on the phone, made-up people (never real history), one focused check per task, paths not replayed.

**The story, in short:**
- **The hook:** both missions ended pointing back at Chronos ("every road comes out here", Hayes said). Now the record shows it plainly: in **Lisbon, October 1908**, a woman appears in three photographs wearing a Chronos cuff stud, the one you press to come home. Chronos has never sent anyone to 1908. Shaw wants to know who she is before anyone upstairs asks.
- **Your past echoes:** Shaw's briefing changes with what you did with the heart (if Chronos has it, the archive's drawer was opened last night) and with what you told Céleste (if she knew about 2048, a line of her notebook turns up in 1908).
- **Lisbon, 1908:** a steep street of the old town running down to the river, tiled house fronts, a little yellow electric tram, washing lines, a café, a viewpoint over the roofs and the water. Warm, late afternoon, gulls.
- **Chapter one:** find the photographer who took the three pictures, learn the woman's name, and find where she's staying. **The choice:** how you approach her (openly, as a fellow traveller; through someone she trusts; or by following her). Each way gives its own chapter two later.
- **The ring** gains a third destination; Paris and Whitechapel stay open, with their "afterwards" lines.

**What 1.5 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 ✅ | **A third mission in the game** | The journal, objectives, save and cards learn about mission three. Shaw's Paris debrief leads into the new briefing. Old saves keep working. | A finished-Paris save: mission three begins. |
| 2 ✅ | **The briefing and the ring** | Shaw's third briefing (by your past choices), a word from Hayes, and the technician's ring offers Lisbon 1908. A new outfit for 1908. | The briefing, then the jump. |
| 3 ✅ | **The old-town street** | A new outdoor area: a steep street with steps, tiled fronts, balconies and washing lines, the tram on its rails, a café, and a viewpoint over the roofs to the river. Late-afternoon light. | Walk it end to end; speed at the busiest spot. |
| 4 ✅ | **The people of Lisbon** | 5–6 new people in 1908 clothes (the photographer, a tram conductor, a café owner, a washerwoman, a boy selling papers, the woman herself glimpsed far off), with their lines and clues. | Look at them; speed with everyone in. |
| 5 ✅ | **Chapter one's story** | The objectives from arriving to finding where she stays; the first choice and its replies; an END OF CHAPTER ONE card. | Each answer of the choice reaches the card (by script). |
| 6 ✅ | **1.5 test pass** | PC check, labels to 1.5, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, then a stop at task 6 with the results, before any upload. About the size of 1.2.

**Questions for you (defaults in bold):**
1. **Lisbon, October 1908 (default)**, or another city and year?
2. **A third mission (default)**, or a polish round first (anything in the first two missions you'd like better)?
3. **The mystery is "the other traveller": a woman with a Chronos cuff stud in 1908 (default)**, or another idea?
4. **The name: "Prototype 1.5" (default).**

## 32. Prototype 1.5 test pass and evaluation (2026-12-10)

**What was built:**
- **Mission three, THE OTHER TRAVELLER:** after Shaw's Paris debrief, the Paris end objective now says "report to Dr. Shaw: something new has come up", and Shaw's third briefing takes over at her desk. It changes with your past: if Chronos took the heart, the archive drawer was found open at 03:12; if Céleste knew the truth, a pawnshop ledger in Lisbon copies out the first line of her notebook. Then Hayes has a word, and the technician's ring offers **Lisbon, October 1908** (Paris and Whitechapel stay on it). Old saves carry on: the new objectives come after the Paris ones.
- **A 1908 outfit:** a light grey suit, a grey bowler and the same gold scarf.
- **Rua do Mirante, Lisbon** (`src/lisbon.ts`): a sloping street of Lisbon cobbles running down to a terrace, with tiled and colour-washed houses, shutters, iron balconies, washing lines, tram rails and the overhead wire, a little yellow tram, the Café do Mirante with its striped awning, the photographer's window of portraits, the Pensão Estrela, and the terrace railing with benches and a lamp. Below it, the roofs fall away to the river and the far bank, under a gold-to-blue October sky. You walk up and down the slope (the ground follows it).
- **Six people** (`people.ts`): Senhor Sequeira the photographer, Senhor Nunes the tram conductor, Dona Amélia at the café, Rosa the washerwoman, Tó the newspaper boy, and Mrs. Clara Wynn in grey at the railing. All made up.
- **Chapter one** (`src/lisbon-story.ts`): ask around (any two people, or go straight to the photographer), find Sequeira (he kept one plate she asked him to break), ask Dona Amélia where she stays, then the choice at the railing: **openly** (show your cuff stud), **through Rosa** (a note with the linen), or **follow her**. Each gives its own reply, clue, decision and END OF CHAPTER ONE card. She leaves the terrace afterwards.

**Checked on PC (one focused check per task):**
- The game loads with no errors; labels say 1.5.
- A finished-Paris save: the Paris debrief steps aside, the Lisbon briefing and Hayes's word come up, and the right people step aside after.
- The jump to Lisbon: you arrive at the top of the street in the 1908 outfit, and the arrival is recorded.
- The street from the top and the view from the terrace (two fixes made: the roofs below were too high and hid the river, and the cobbles were too harsh).
- The choice at the railing, answer "through Rosa": its reply, clue and the END OF CHAPTER ONE card; Mrs. Wynn is gone afterwards.

**Not checked (honest list):**
- The other two answers ("openly", "follow") on screen; they use the same path as "through Rosa".
- Shaw's briefing and the ring's Lisbon answer on screen (checked by their conditions only), and the briefing's two "past" lines.
- Speed on the phone; the strict type check (it runs on GitHub at upload).

**Evaluation:** **Go.** Lisbon reads as its own place: warm, steep and busy after the grey of 1888 and the night of Paris.
## 33. Prototype 1.6 plan: "The room at the top" (the third mission, chapter two; approved with the defaults 2026-12-10) ✅ tasks 1–5 built

**Goal:** the middle of the Lisbon mission. Chapter one asked "who is the woman with our stud?"; chapter two answers it, and how you chose to approach her starts to matter. Same rules: everything made in code, light enough for the phone, made-up people (never real history), one focused check per task, paths not replayed.

**The story, in short:**
- **Your approach pays off** (each way has its own steps, and all three reach her room at the top of the Pensão Estrela):
  - **Openly:** that night, the pensão's landlady, Dona Fernanda, lets you up the stairs. Mrs. Wynn is waiting, with the door locked behind you and the lamp turned low. She's frightened, and angry with you for being seen.
  - **Through Rosa:** the next morning, at the tram stop. She rides one stop with you on the little yellow tram (a short scene, standing on its platform as the street goes by), then takes you up to her room by the back way. She's calm, and she's already decided how much to tell you.
  - **Following her:** that night, while she's at the railing again, you get in by the yard and the back stairs and search her room first (three things to find). Then she comes back and finds you there. She knows more about you than you thought.
- **Who she is.** Clara Wynn isn't her name. She's a Chronos traveller **from 2071**, sent to 1908 by a Chronos that doesn't exist yet. Her ring failed on "the day every tram stopped" (what the conductor saw was her arrival). She's been hiding for six weeks, trying to change nothing. The photographs were her one mistake.
- **A little puzzle:** she reads only the shipping news. In her room, the ships she has circled, read in order, spell out when and where her way home will open (three answers, like Céleste's letter).
- **The second choice in Lisbon:** she asks you not to tell Shaw. **Promise** to keep her secret, **refuse** (you'll report everything), or **offer to take her home** through your own stud now (risky: no one knows what two travellers on one stud would do). It changes chapter three and goes in the journal.
- **Time of day:** Lisbon at night (lamps lit, windows glowing, stars over the river) for "openly" and "following her"; an early morning (low light, a pale sky, the street just waking) for "through Rosa".

**What 1.6 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| ✅ 1 | **Lisbon by night and by morning** | Two new moods for the street, chosen by your approach and saved with the game: night (dark sky, stars, lamps and lit windows, the river dark with a few lights) and early morning (pale gold light, long shadows). People move to their night or morning places; a few go home. | Pictures of each; speed at the top of the street. |
| ✅ 2 | **The Pensão Estrela** | Its door opens: a narrow hall and stairs, and **her room at the top**: an iron bed, a trunk, a desk with newspapers, a washstand, a lamp, and a window over the roofs to the river. | Walk in and up; look round the room. |
| ✅ 3 | **Three ways in** | Openly: Dona Fernanda and the stairs. Through Rosa: the tram stop and one stop on the tram (the tram moves down the street with you on it). Following her: the yard, the back stairs, and the search before she returns. | Each way reaches the room (with test saves, not replayed by hand). |
| ✅ 4 | **New people** | Dona Fernanda, the landlady; a night watchman with his lantern and keys; and Mrs. Wynn up close (her face, her cuff, the stud). The street's people in their night and morning places. | Look at them; speed with everyone in. |
| ✅ 5 | **Chapter two's story** | Her story, the shipping-news puzzle, the second choice and its replies, an END OF CHAPTER TWO card. A word for Hayes's postcard (a small touch at home). | The whole chapter with one answer; the card for each answer (by script). |
| 6 | **1.6 test pass** | PC check, labels to 1.6, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, with one focused check each, then a stop at task 6 with the results, before any upload. About the size of 1.3.

**Questions for you (defaults in bold):**
1. **She's a Chronos traveller from 2071, stranded (default)**, or keep who she is a mystery until chapter three?
2. **The second choice: promise, refuse, or offer to take her home (default)**, or another choice?
3. **Night for two ways, early morning for the third (default)**, or night for all three (a little less work)?
4. **A short tram ride on the "through Rosa" way (default)**, or no ride (cheaper on the phone)?
5. **The name: "Prototype 1.6" (default).**

---
## 34. Prototype 1.6 test pass (2026-12-10, on the PC, before upload)

**Checked on the PC (test page, with test saves):**
- **Time passes:** after the chapter-one card, "Through Rosa" fades to THE NEXT MORNING (pale sky, the tram waiting at the stop, Mrs. Wynn beside it). "Openly" and "following her" fade to night (lanterns lit, windows glowing, stars, lights on the far bank).
- **Openly:** the front door, then Dona Fernanda stops you on the stairs until you talk to her, then up four flights to her room, with Mrs. Wynn waiting.
- **Through Rosa:** the tram ride works: you and Mrs. Wynn stand on the back platform while it rolls down the hill (about 9 seconds), then in by the back way to her room.
- **Following her:** the night watchman (with his lantern) opens the yard gate, you climb the back stairs, and the three searches (trunk, wardrobe, telescope) work. After the third: "The door opens behind you," and she's there.
- **Her story, the shipping-news puzzle (a wrong answer tried too), the promise, and the END OF CHAPTER TWO card** all play through.
- No new errors in the console.

**Fixed during the test:**
- Arriving in her room by the back door put you against the wall: you now arrive further in.
- Mrs. Wynn appeared right on top of you when she came back: she now stands in the middle of the room.
- Her room was a little dark: the lamp and the room light are brighter.

**Not checked (honestly):**
- The cards for "refuse" and "take her home", Hayes's postcard at home, and every repeat line. They were written with the rest but not clicked through.
- Speed on the phone (the night street has five lanterns with real lights, which is the heaviest new part). This needs your phone check.
- The TypeScript type check (it runs on GitHub when we upload).
- With the test saves, the objective box in the corner still showed an old Paris line, because the test saves skip parts of Paris. A real save shouldn't do this, but keep an eye on it.

**Short evaluation:** chapter two is complete and playable on all three ways. The night street is the best-looking Lisbon yet. The tram ride is simple (you can't walk during it), but it reads well.
---
## 35. Prototype 1.7 plan: "Belém" (the third mission, chapter three, the end of Lisbon; approved with the defaults 2026-12-10) ✅ tasks 1–5 built

**Goal:** the end of the Lisbon mission. Chapter two left two questions: will Clara get home, and who in 2048 told the search where to find her? Chapter three answers both, and your two Lisbon choices (how you approached her, and what you told her) decide how it plays out. Same rules: everything made in code, light enough for the phone, made-up people, one focused check per task, paths not replayed.

**The story, in short:**
- **The 31st of October.** You go down the river to Belém on the tram, at dusk. Clara is waiting on the old stone quay by a little fort on the water, with the Minerva tied up alongside. The ring's way home opens at the end of the quay, but only for a minute, and only at the right moment.
- **A little puzzle:** the fort keeper's tide board and the ship's bell. Clara knows *where*, but not *exactly when*; you work it out from the tide times and the bells (three answers, like before).
- **Someone else comes.** It depends on what you told her:
  - **Promised or offered to take her:** a man in a grey coat, a Chronos field agent from 2048 sent "off the books" to bring back her ring (2071 technology nobody in 2048 should have).
  - **Refused (you reported her):** Dr. Shaw herself comes through the ring, to see Clara with her own eyes. And the man in the grey coat is right behind her.
- **The last choice in Lisbon:** **help Clara home** (you hold the agent back while the way opens), **hand her ring to the agent** (Chronos gets the future's technology, and Clara stays in 1908), or **send the agent home instead** (you trick him into the way home with Clara's dead ring, a risky one). It ends the mission and goes in the journal.
- **Back at Chronos:** a debrief with Shaw, and **Professor Hayes's confession**: he told the search where to find the photographs. He found Clara in his archive years ago, and wanted someone kind to reach her first. Your choices change what Shaw does about it.
- **END OF THE LISBON MISSION** card, with all your Lisbon decisions.

**What 1.7 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| ✅ 1 | **Belém at dusk** | A new place: the stone quay, the little fort with its tide board, the Minerva at her moorings, lamps coming on, the wide river and an orange sky. Low fog over the water. | Pictures; speed on the quay. |
| ✅ 2 | **Getting there** | The tram to Belém (the same tram, a short ride with the river going by), and a "time passes" fade to the 31st. The way home at the end of the quay: a ring of light on the water that opens and closes. | The ride and the arrival. |
| ✅ 3 | **New people** | The fort keeper, the man in the grey coat, Clara on the quay, and Dr. Shaw in 1908 clothes (on one path). | Look at them; speed with everyone in. |
| ✅ 4 | **Chapter three's story** | The tide puzzle, the arrival, the last choice and its three endings (the way home opening, Clara leaving or staying). | Each ending once (by test save). |
| ✅ 5 | **The debrief and the end of the mission** | Back at Chronos: Shaw and Hayes, Hayes's confession, the END OF THE LISBON MISSION card, and the journal's mission summary. | The card for each ending (by script). |
| 6 | **1.7 test pass** | PC check, labels to 1.7, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, with one focused check each, then a stop at task 6 with the results, before any upload. About the size of 1.6.

**Questions for you (defaults in bold):**
1. **Professor Hayes is the one who told the search, out of kindness (default)**, or keep it a mystery for the next mission?
2. **The last choice: help her home, hand over her ring, or send the agent home instead (default)**, or another choice?
3. **Dr. Shaw comes to Belém only if you reported Clara (default)**, or she never leaves 2048?
4. **1.6 and 1.7 uploaded together when 1.7 is done (default)**, or upload 1.6 first?
5. **The name: "Prototype 1.7" (default).**
---
## 36. Prototype 1.7 test pass (2026-12-10, on the PC, before upload)

**Checked on the PC (test page, with test saves):**
- **The 31st:** after chapter two, the street is back to an afternoon, the tram waits at the stop, and Clara's room is empty. The tram ride takes you alone down to Belém (the first arrival is marked in the journal).
- **Belém at dusk:** the quay, the fort and its keeper, the tide board, the Minerva, the lamps, the orange sky and a few early stars. Your save remembers you're there.
- **The story on the "refuse" path:** Clara, the keeper, the tide board, the tide puzzle (right answer), Dr. Shaw and Mr. Kell arriving, the last choice ("help her home"): the way of light opens at the end of the quay, Clara goes, and the MISSION COMPLETE card shows.
- **The "trick" ending on the "promise" path** (no Shaw): Kell is taken, Clara stays, and her repeat line works.
- **Back at Chronos:** Shaw's debrief and Hayes's confession play through.
- **The tram back up** from Belém to the Rua do Mirante.
- No errors in the console.

**Fixed during the test:**
- The quay's paving was stretched into stripes (the same texture-direction catch as the Lisbon cobbles in 1.5).
- When the way opened, the camera looked at the ship instead of the way. It now turns to face the light.
- A leftover line from 1.5 hid Mrs. Wynn at the railing at night on the "following her" path (in 1.6). It's removed.

**Not checked (honestly):**
- The "ring" ending, and the "take her home" path's lines with Kell (written, not clicked through).
- The two wrong answers to the tide puzzle (written like the shipping-news ones, not clicked).
- Speed on the phone: Belém has the ship, the fort, four lamps with light and the way's light. Your phone check is needed.
- The TypeScript type check (it runs on GitHub when we upload).
- With the test saves the objective box still showed an old Paris line (the test saves skip parts of Paris); a real save shouldn't do this.

**Short evaluation:** the Lisbon mission is complete from briefing to confession, with your three Lisbon choices each changing what happens. Belém at dusk is the most atmospheric place so far. The way of light is simple, but it reads clearly.
---
## 37. Prototype 1.8 plan: "Upstairs" (the fourth mission, chapter one; approved with the defaults 2026-12-10)

**Goal:** start the fourth mission. Lisbon ended with Hayes's warning: somebody upstairs at Chronos read the search before Shaw did, and somebody signed Mr. Kell's jump. Chapter one opens a new floor at Chronos HQ, then sends you to a new place and time. Same rules: everything made in code, light enough for the phone, made-up people (never real history), one focused check per task, paths not replayed.

**The story, in short:**
- **Shaw's briefing.** Kell's jump was signed with the Board's own seal. Only three people upstairs can use it. Shaw can't go up there herself without warning them; you can, as "the agent who's just back from Lisbon, for the Board's questions".
- **Upstairs: the Board floor (a new place at HQ).** A quiet floor above the hall: glass offices, a long boardroom table, a view over London in 2048 at night. Three Board members, all made up:
  - **Ms. Imogen Vale**, Operations: polite, precise, signs every jump.
  - **Mr. Arthur Penrose**, Finance: old, tired, and too interested in what 2071 technology would be worth.
  - **Dr. Lena Kade**, Research: brilliant, impatient, and the only one who's read Hayes's archive.
- **Looking round** (three things to find, like Clara's room): the seal's log, a deleted jump request, and a carnival mask on a desk that has no business being in 2048. They all point the same way: a jump has been booked, off the books, to **Venice, February 1912**, during the carnival.
- **The first choice:** who you tell about the Venice jump. **Shaw** (she'll watch the Board, and they'll notice), **Hayes** (he'll search the archive quietly, which is slower), or **nobody** (you go alone, and nobody upstairs knows you know).
- **Venice, carnival, 1912.** You jump in at dusk: a small square by a canal, a bridge, lanterns, people in masks and cloaks, a gondola tied up, a café with music. Somebody from 2048 is here in a mask, and you have to find which one, without being seen looking. Chapter one ends when you find the right mask (with a short card, END OF CHAPTER ONE).

**What 1.8 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Upstairs at Chronos** | A new floor above the hall, reached by a lift from HQ: glass offices, the boardroom, the night view over London 2048. | Walk round it; speed. |
| 2 | **The Board** | Three new people (Vale, Penrose, Kade), their talks, and the search (three things to find). Shaw's new briefing and the first choice. | Talk to each; the search; the choice (one answer). |
| 3 | **Venice, 1912** | A new place: a little square on a canal at carnival dusk, a stone bridge, lanterns, a café, a gondola, the water. New clothes for you (a cloak and a mask). The ring gets "Venice". | Pictures; speed in the square. |
| 4 | **The people in masks** | Five or six carnival people in masks and cloaks (a mask seller, a gondolier, a musician, revellers), and the one from 2048 among them. | Look at them; speed with everyone in. |
| 5 | **Chapter one in Venice** | Finding the right mask (asking around, small clues, no rushing), the END OF CHAPTER ONE card, and the new mission in the journal. | The chapter once, and the card (by script). |
| 6 | **1.8 test pass** | PC check, labels to 1.8, a short evaluation, upload (when you say so), your phone check. | |

**How it's built:** after you approve, tasks 1–5 in one go, with one focused check each, then a stop at task 6 with the results, before any upload. A little bigger than 1.5 (it has two new places).

**Questions for you (defaults in bold):**
1. **Venice at carnival, February 1912 (default)**, or another place and time?
2. **Three Board members, and which one is behind it stays secret until the end of the mission (default)**, or reveal it sooner?
3. **The first choice: tell Shaw, tell Hayes, or tell nobody (default)**, or another choice?
4. **A cloak and a mask for you in Venice (default)**, or your usual 1900s clothes?
5. **The name: "Prototype 1.8" (default).**
---
## 38. Prototype 1.8 results (built 2026-12-10)

✅ **Built, tested on the PC, waiting for the owner's go-ahead to upload.**

| # | Task | Done | Checked |
|---|---|---|---|
| 1 | Upstairs at Chronos | ✅ The Board floor (`src/upstairs.ts`): the lift from the hall's steel door, four glass offices (the fourth with its nameplate taken down), the boardroom table, the seal in its case with its log, the records terminal, London at night through the south wall. | Walked round it; brightened it and gave the chairs seats and backs after the first look. 60 fps, 27 draw calls. |
| 2 | The Board | ✅ Ms. Vale, Mr. Penrose, Dr. Kade (`src/people.ts`); Shaw's new briefing, their talks, three things to find, and the choice (`src/board-story.ts`). | All three talks, all three finds, the choice ("tell nobody"). |
| 3 | Venice, 1912 | ✅ The square on the canal (`src/venice.ts`): paving with white stone lines, a well, houses with green shutters, the café, the mask stall, the canal with a gondola, poles and a stepped bridge, paper lanterns, a violet dusk sky. Your new outfit: a long black cloak, top hat, gold half-mask, the gold scarf (`src/player.ts`). Masks for anyone (`src/figure.ts`). The ring offers Venice. | Pictures; smaller paving and no collar on the cloak after the first look. 60 fps, 45 draw calls (Lisbon's street: 63). |
| 4 | The people in masks | ✅ The mask seller, the gondolier, the fiddler, two revellers, three white masks. | Looked at them up close. |
| 5 | Chapter one in Venice | ✅ Ask two of three locals, then three white masks: two wrong (they notice), one right at the foot of the bridge. The END OF CHAPTER ONE card; the journal has the new mission, UPSTAIRS. | Two locals, a wrong mask, the right one, the card (by script). |
| 6 | Test pass | ✅ Labels 1.8. | |

**Not tested:** the "tell Shaw" and "tell Hayes" lines; going straight to the right mask; the fiddler's lines; the phone; the type check (that runs on GitHub at upload).
**Other changes:** the end of THE OTHER TRAVELLER now completes once Hayes has confessed, so the new mission shows next; Shaw's Lisbon debrief gives way to the new briefing.
---
## 39. Prototype 1.9 plan: "Midnight" (UPSTAIRS, chapter two; approved with the defaults 2026-12-10)

**Goal:** the second chapter of the fourth mission. The man in the white mask said: midnight, the back room of the café. Same rules: made in code, light enough for the phone, made-up people, one focused check per task.

**The story, in short:**
- **Midnight in the square.** The same square, now at night: the lanterns burning low, the crowd thinner, the music gone quiet, mist on the canal. The café's front is shut; the way in is through a side door in the alley.
- **The back room (a new place).** A low room behind the café: a stove, wine barrels, a table with a single candle, and a back door straight onto the water. The man from 2048 takes off his mask: **Tomas Rye**, a Chronos field agent who was told he was on a secret Board errand. His orders: collect a small sealed case from a glassmaker at midnight and bring it home. He doesn't know what's in it, and he's started to wonder.
- **The case.** Tomas never collected it: the glassmaker didn't come. You find out why: someone else came first, a woman in a gold mask, who paid for it with the same coins from 1913. The glassmaker's daughter, **Lucia**, saw her face.
- **The choice:** what you do with Tomas. **Bring him home to Shaw** (he'll testify, but the Board will know you have him), **send him home alone as if nothing happened** (he'll keep watching upstairs for you, a friend on the inside), or **follow the gold mask yourself and let him go** (you keep the trail, and lose your only witness).
- Chapter two ends with the card. The gold mask, and who she answers to upstairs, are for chapter three.

**What 1.9 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Venice at midnight** | The square at night after chapter one: lower lanterns, fewer people, mist on the canal, the café shut, a side door into the alley. | Pictures; speed. |
| 2 | **The back room** | A new small room: stove, barrels, candle, the water door. | Walk round it. |
| 3 | **Tomas and Lucia** | Two new people: Tomas without his mask, and Lucia, the glassmaker's daughter (in the square at midnight, by the bridge). | Look at them. |
| 4 | **Chapter two** | Tomas's story, finding Lucia, what she saw, the choice, the END OF CHAPTER TWO card, Shaw's reaction at home. | One path through, and the card. |
| 5 | **1.9 test pass** | PC check, labels to 1.9, short evaluation; upload 1.8 and 1.9 together when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **Midnight in the same square, then the café's back room (default)**, or somewhere new in Venice?
2. **The agent's name: Tomas Rye (default).**
3. **The choice: bring Tomas home, send him back as your friend on the inside, or let him go and follow the gold mask (default)**, or another choice?
4. **Upload 1.8 and 1.9 together after this (default).**
---
## 40. Prototype 1.9 results (built 2026-12-10)

✅ **Built, tested on the PC, waiting (with 1.8) for the owner's go-ahead to upload.**

| # | Task | Done | Checked |
|---|---|---|---|
| 1 | Venice at midnight | ✅ After chapter one's card the square fades to midnight: lanterns low, the sky dark, mist on the canal, the café shuttered, its side door ajar; the crowd gone home, only the gondolier left (`src/venice.ts`). | Picture; 60 fps, 37 draw calls. |
| 2 | The back room | ✅ A new room behind the café (`buildBackRoom` in `src/venice.ts`): beams, a stove, barrels, shelves of bottles, a table with one candle, the water door. | Made it deeper and brighter after the first look (the camera was squeezed). |
| 3 | Tomas and Lucia | ✅ `src/people.ts`. | Seen in play. |
| 4 | Chapter two | ✅ Tomas's story, Lucia by the bridge, the choice (home / inside / follow), the END OF CHAPTER TWO card, Shaw's debrief at home (`src/board-story.ts`, `src/main.ts`). | One path ("bring him home"), the card, Shaw. |
| 5 | Test pass | ✅ Labels 1.9. | |

**Not tested:** the "inside" and "follow" answers; Shaw's lines for "Hayes" and "nobody"; the phone; the type check (runs on GitHub at upload).
---
## 41. Prototype 1.10 plan: "The Glass Island" (UPSTAIRS, chapter three, the end of the fourth mission; approved with the defaults 2026-12-10)

**Goal:** finish the fourth mission. The gold mask took the humming case across the lagoon. Chapter three follows her, finds out what the case is, and reveals who upstairs is behind it all. Same rules: made in code, light enough for the phone, made-up people and places, one focused check per task.

**The story, in short:**
- **Across the lagoon.** The gondolier takes you, at the hour before dawn, to a small made-up island of glassworks, the **Isola dei Vetri**: a stone landing, a dark glassworks with its furnace still glowing, stacks of firewood, a bell tower, and the lagoon going pale grey all around.
- **How you get there depends on chapter two.** Brought Tomas home: Shaw sends you back with his statement, and the gondolier is expecting you. Sent him back upstairs: a message from Tomas reaches you, telling you where the case is going. Followed her yourself: you still have the trail, and you're ahead of everyone.
- **The glassworks.** The old master glassmaker, **Maestro Orso**, was paid to melt the case's silver shell off in his furnace and set what's inside into glass. Three things to find: the drawing she gave him, the empty silver shell, and her gold mask, left on a bench.
- **The case.** Inside it is a ring, a working Chronos ring the size of a dinner plate, made in secret upstairs from what was learned of Clara's ring from 2071. It's the "ring Dr. Kade can't see". It explains the seven ripples.
- **The gold mask.** She's there at the furnace, unmasked: **Ms. Vale**, who signs every jump and "doesn't remember" signing Kell's. She wanted a ring of her own, so the Board could never again be told no.
- **The last choice: what happens to the small ring.** **Drop it in the furnace** (it's gone for ever, and so is any way to prove what she did), **take it home to Shaw** (proof, and a second ring that Chronos now has to decide about), or **give it to Dr. Kade** (research gets the answer to her seven ripples, and the Board keeps its secret).
- **Back at Chronos:** Shaw's debrief, and an empty office upstairs. The MISSION COMPLETE card with your main decisions in UPSTAIRS, and the timeline wall updated.

**What 1.10 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **The Isola dei Vetri** | A new place: the landing, the glassworks with its glowing furnace, firewood, a bell tower, the lagoon at the grey hour before dawn. | Pictures; speed. |
| 2 | **The crossing** | The gondolier takes you from the square to the island and back (a fade, with a short scene). The opening differs with your chapter two choice. | One crossing. |
| 3 | **Maestro Orso and Ms. Vale** | Two people at the island: the old glassmaker, and Vale in her travelling clothes, unmasked. | Look at them. |
| 4 | **Chapter three** | Three things to find, Orso's story, Vale at the furnace, the last choice, the MISSION COMPLETE card; Shaw's debrief; Vale's office empty. | One path through, the card. |
| 5 | **1.10 test pass** | PC check, labels to 1.10, short evaluation; upload 1.8, 1.9 and 1.10 together when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **The gold mask is Ms. Vale (default)**, or Mr. Penrose or Dr. Kade?
2. **The made-up glass island at the grey hour before dawn (default)**, or somewhere else?
3. **The last choice: the furnace, take it to Shaw, or give it to Dr. Kade (default)**, or another choice?
4. **This ends the fourth mission (default)**, or keep UPSTAIRS going for another chapter?
---
## 42. Prototype 1.10 results (built 2026-12-10)

✅ **Built, tested on the PC, waiting (with 1.8 and 1.9) for the owner's go-ahead to upload.**

| # | Task | Done | Checked |
|---|---|---|---|
| 1 | The Isola dei Vetri | ✅ `src/island.ts`: the landing and gondola, the open glassworks shed with its glowing furnace and chimney, benches with glass rods and pots, firewood, a leaning bell tower, bare trees, the pale lagoon, a grey sky going pink in the east. | Picture; 60 fps, 30 draw calls. |
| 2 | The crossing | ✅ The gondolier takes you across after Shaw's midnight debrief (what he says depends on what you did with Tomas), and the gondola brings you back to the square. | One crossing each way ("inside" path). |
| 3 | Maestro Orso and Ms. Vale | ✅ `src/people.ts`. Vale appears at the furnace once you've looked round. | Seen in play. |
| 4 | Chapter three | ✅ Orso's story, three things to find (the drawing in Vale's hand, the silver shell, the gold mask), Vale at the furnace and the last choice (furnace / Shaw / Kade), the MISSION COMPLETE card, Shaw's last debrief, Vale's office empty upstairs (unless you gave the ring to Kade), and a new line on the timeline wall (`src/board-story.ts`, `src/main.ts`, `src/timeline.ts`). | One path (the furnace), the card, Shaw, the empty office, the timeline line. |
| 5 | Test pass | ✅ Labels 1.10. | |

**Not tested:** the "Shaw" and "Kade" endings, the crossing lines for "home" and "follow"; the phone; the type check (runs on GitHub at upload).
**Noticed:** Lisbon's choices still don't appear on the timeline wall (they never did); a small job for later.
---
## 43. Prototype 1.11 plan: "The Seventh Ripple" (the fifth mission, chapter one; approved with the defaults 2026-12-10)

**Goal:** start the fifth mission. Dr. Kade found seven ripples in the records with no jump attached. Ms. Vale's ring explains six of them. The seventh is older than her ring, and it points somewhere new. Same rules: made in code, light enough for the phone, made-up people, one focused check per task. Also one small fix that's been waiting.

**The story, in short:**
- **Dr. Kade's summons.** She calls you upstairs (whatever you did with Vale's ring). "Six ripples are Vale's. The seventh isn't. It's from before her ring existed, and it's the biggest of them all." It's centred on **New York, December 1925**, a nightclub on a snowy night.
- **Hayes's archive.** Hayes finds an old photograph of the club's opening night. In the corner, a man is wearing a tie pin shaped like the mark from the room at the top in Whitechapel: **THE LEGACY**, the secret society from the very first mission.
- **New York, 1925 (a new place).** A snowy side street at night: brownstone steps, a fire escape, a newsstand, a lamppost, a parked car, steam rising from the street, and the club's door under a little green light. You need a way in: the doorman wants a password.
- **Getting in (the first choice):** **buy the password** from the newsboy, **bluff** the doorman with a name from the photograph, or **go round the back** through the kitchen alley.
- **Inside the club (a second new place):** a small stage with a band, round tables, a long bar, and a booth at the back where the man with the tie pin is waiting for someone. Chapter one ends when you sit down opposite him (END OF CHAPTER ONE).
- **People (all made up):** Dr. Kade, the newsboy, the doorman, a cook in the alley, the singer, the barman, and the man with the tie pin.

**What 1.11 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Lisbon on the timeline wall** | The small fix: the Lisbon mission's choices finally appear on the wall at HQ, like the other missions'. | Read the wall once. |
| 2 | **The briefing** | Kade's summons upstairs, Hayes's photograph, the new mission in the journal, the ring offers New York. | Both talks. |
| 3 | **New York, 1925** | The snowy street at night (with falling snow, kept light for the phone), and your new clothes: a dark overcoat, a fedora, a scarf. | Pictures; speed. |
| 4 | **The club** | The inside of the club: stage, band, tables, bar, the back booth. | Walk round it; speed. |
| 5 | **The people** | The newsboy, the doorman, the cook, the singer, the barman, the band, the man with the tie pin. | Look at them. |
| 6 | **Chapter one** | The three ways in, the people's talks, the END OF CHAPTER ONE card. | One way in, the card. |
| 7 | **1.11 test pass** | PC check, labels to 1.11, short evaluation; upload 1.8 to 1.11 together when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **New York, December 1925, a nightclub on a snowy night (default)**, or another place and time?
2. **THE LEGACY (the secret society from mission one) comes back (default)**, or someone new?
3. **The first choice: buy the password, bluff the doorman, or go round the back (default)**, or another choice?
4. **Include the small Lisbon timeline fix (default).**
---
## 44. Prototype 1.11 results (built 2026-12-10)

✅ **Built, tested on the PC, uploaded 2026-12-10 with 1.8 to 1.10 (build #48).**

| # | Task | Done | Checked |
|---|---|---|---|
| 1 | Lisbon on the timeline wall | ✅ What you did about Clara, and what happened at Belém (`src/timeline.ts`). | Read on the wall. |
| 2 | The briefing | ✅ Kade's summons upstairs (it changes if you gave her Vale's ring), Hayes's photograph with THE LEGACY's tie pin, the ring offers New York (`src/newyork-story.ts`, `src/board-story.ts`, `src/lisbon-story.ts`, `src/paris-story.ts`). | Both talks; the ring. |
| 3 | New York, 1925 | ✅ `src/newyork.ts`: the snowy street, with brownstones, stoops, fire escapes, shops, a newsstand, lamp posts, a parked car, steam from a grating, the alley to the kitchen door, the club's green light, and falling snow. New clothes: overcoat, fedora, scarf (`src/player.ts`, `src/figure.ts`). | Picture; 60 fps, 43 draw calls. |
| 4 | The club | ✅ The Golden Hour: stage with curtain and footlights, piano, bar with bottles and stools, round tables with lamps, the red booth. | Picture; 60 fps, 21 draw calls. |
| 5 | The people | ✅ Sal the newsboy, Otto the doorman, Mrs. Dunne the cook, Josie the singer, Frankie the barman, the band of three, Mr. Elias Crane (`src/people.ts`). | Seen in play. |
| 6 | Chapter one | ✅ The three ways in (password, bluff, the kitchen), the talks inside, Mr. Crane, the END OF CHAPTER ONE card (`src/main.ts`). | The kitchen path to the card. |
| 7 | Test pass | ✅ Labels 1.11. Fixed in testing: the New York newsboy had the same name inside the game as the Lisbon one, so the two got mixed up; he's "Sal" now. | |

**Not tested:** the "password" and "bluff" ways in; the front door out; Kade's lines when she doesn't have the ring; the phone; the type check (runs on GitHub at upload).
---
## 45. Prototype 1.12 plan: "Tomorrow Night" (THE SEVENTH RIPPLE, chapter two; approved with the defaults 2026-12-10)

**Goal:** the second chapter of the fifth mission. Mr. Crane asked for one thing from your time before he'll talk. Same rules: made in code, light enough for the phone, made-up people, one focused check per task.

**The story, in short:**
- **Back at Chronos.** Hayes and Kade both have an opinion about what you should take to Crane. Hayes: "Nothing real. THE LEGACY keep everything." Kade: "Something real, or he won't talk."
- **The choice: what you bring him.**
  - **your Chronos stud** (the real thing: it proves everything, but it's how Chronos finds you);
  - **a coin from 2048** (small and harmless, or so you think);
  - **a fake**: a 1925 trinket Hayes dresses up to look like the future.
- **The next night in New York.** The street again, a little later and colder. The Golden Hour is closed for a private party, and Otto sends you up the fire escape.
- **Crane's rooftop (a new place).** A snowy roof above the club: water tanks, chimneys, a pigeon loft, a little glass greenhouse where Crane grows oranges in winter, and the whole city glowing below.
- **What Crane tells you.** On opening night in 1925, THE LEGACY switched on a ring of their own, the first ever, and every light in the city went out. That is the seventh ripple. It worked once and never again, and Crane has been waiting for someone from the future to tell him why. How much he trusts you depends on what you brought.
- **A second choice at the end:** **help him** understand the ring, **lie to him**, or **walk out**. END OF CHAPTER TWO.
- **People:** the same cast, plus Crane's quiet assistant, Miss Hale, who looks very like someone from Whitechapel.

**What 1.12 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Back at Chronos** | Hayes's and Kade's advice, and the choice of what to bring. | Both talks, one choice. |
| 2 | **The next night** | The street later and colder (more snow, the club shut), Otto and the fire escape. | Picture. |
| 3 | **The rooftop** | The new place above the club. | Picture; speed. |
| 4 | **Miss Hale** | One new person. | Look at her. |
| 5 | **Chapter two** | Crane's story (three versions, by what you brought), the last choice, the END OF CHAPTER TWO card, a line on the timeline wall. | One path, the card. |
| 6 | **1.12 test pass** | PC check, labels to 1.12, short evaluation; upload when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **What you can bring: the stud, a 2048 coin, or a fake (default)**, or other things?
2. **A rooftop above the club (default)**, or somewhere else (his office, a power station)?
3. **Miss Hale, a link back to Whitechapel (default)**, or no link?
4. **The last choice: help him, lie to him, or walk out (default)?**
---
## 46. Prototype 1.12 results (built 2026-12-10)

✅ **Built, tested on the PC, uploaded 2026-12-10 (build #51, passed).**

| # | Task | Done | Checked |
|---|---|---|---|
| 1 | Back at Chronos | ✅ Kade's and Hayes's advice, and the choice at Hayes's desk: your stud, a 2048 coin, or Hayes's fake (`src/newyork-story.ts`). | Both talks; the coin. |
| 2 | The next night | ✅ The street later and colder: the green light out, a CLOSED card on the door, harder snow, Mrs. Dunne gone, and Otto sending you up the fire escape (`src/newyork.ts`, `src/main.ts`). | Picture; Otto. |
| 3 | The rooftop | ✅ `buildRooftop` in `src/newyork.ts`: snowy roof, parapet, two water tanks, chimneys, a pigeon loft with pigeons, a lit greenhouse with three orange trees (and a cracked ring under a cloth), the city all round, falling snow. | Picture; 60 fps, 21 draw calls. |
| 4 | Miss Hale | ✅ Hale's granddaughter, working for Crane, plus Crane in his overcoat (`src/people.ts`). | Seen in play. |
| 5 | Chapter two | ✅ Miss Hale's story, the greenhouse, Crane's story (three versions by what you brought), the last choice (help / lie / walk out), the END OF CHAPTER TWO card, a line on the timeline wall (`src/timeline.ts`). If you gave away your stud, getting home takes the technician eleven minutes. | One path (coin, help), the card, the wall. |
| 6 | Test pass | ✅ Labels 1.12. | |

**Not tested:** the stud and fake versions, the lie and walk-out endings, the fire escape back down; the phone; the type check (runs on GitHub at upload).
**Noticed:** the test browser's own saved game had been reset to Chronos HQ when the browser pane was reopened; it was kept and put back as it was. The game on the owner's iPhone is not affected.
---
## 47. Prototype 1.13 plan: "The Cellar" (THE SEVENTH RIPPLE, chapter three, the end of the fifth mission; drafted 2026-12-10, approved with the defaults the same day)

**Goal:** finish the fifth mission. Same rules: made in code, light enough for the phone, made-up people, one focused check per task.

**The story, in short:**
- **Miss Hale's message.** Back in 2048, Hayes finds an envelope in the archive that has waited a hundred and twenty-three years for you, from Miss Hale: "He's going to switch it on again. New Year's Eve, at midnight, when your ring opens for the jump. Come down the cellar stairs, through the kitchen. R. H."
- **What changes with chapter two:**
  - if you **helped** Crane, he knows exactly what he needs and he's ready;
  - if you **lied**, he's trying anyway, half-blind, and it's dangerous;
  - if you **walked out**, he's waiting to see whether you come back.
  - If he has your **stud** or your **coin**, his ring has something from the future to hold on to.
- **New York, New Year's Eve 1925 (the same street).** Party noise from every window, paper streamers in the snow, and the club full. You go in through the kitchen and down the cellar stairs.
- **The cellar under the stage (a new place).** Brick arches, barrels, a coal chute, and in the middle Crane's ring: a cracked, dark-metal ring as tall as a door, wired to the city's electricity, with Crane at the switch and Miss Hale beside him.
- **Three things to find while the band plays overhead:** the wiring, Crane's notebook, and the crack in the ring.
- **The last choice, at midnight:**
  - **cut the power**: the ring never opens, and the seventh ripple ends here;
  - **let it open**: Crane steps through towards 2048, and you'll meet him there;
  - **give the switch to Miss Hale**: the decision is hers, as her grandfather would have wanted.
- Then MISSION COMPLETE, Shaw's debrief, and a line on the timeline wall.

**What 1.13 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **The envelope** | Hayes and Miss Hale's letter, and the ring set for New Year's Eve. | One talk. |
| 2 | **New Year's Eve** | The street with streamers and party noise; the kitchen and the cellar stairs. | Picture. |
| 3 | **The cellar** | The new place, with the ring as tall as a door, sparking. | Picture; speed. |
| 4 | **Chapter three** | Crane and Miss Hale (lines change with chapter two), three finds, the midnight choice, the MISSION COMPLETE card, Shaw's debrief, the timeline line. | One path, the card. |
| 5 | **1.13 test pass** | PC check, labels to 1.13, short evaluation; upload when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **New Year's Eve 1925, in the cellar under the stage (default)**, or somewhere else?
2. **The last choice: cut the power, let it open, or give the switch to Miss Hale (default)?**
3. **This ends THE SEVENTH RIPPLE (default)**, or should it run longer?
---
## 48. Prototype 1.13 test pass (2026-12-10, on the PC)

**What was built:**
- **Miss Hale's letter.** Hayes has the envelope once you've answered Mr. Crane on the roof. Its lines change with what you told him. The ring then offers "New York, New Year's Eve 1925".
- **New Year's Eve on the same street.** Paper streamers are strung across the street and lie in the snow, there's a "★ 1926 ★" banner over the club, every window is lit, the snow is gentle, and there's party noise. Otto, in a paper hat, sends you round the back. Mrs. Dunne is at the kitchen door, and the kitchen door now leads down to the cellar.
- **The cellar under the stage (new place).** Brick arches, barrels, the coal chute and its heap, the crate with Crane's notebook, a chair, and the ring, as tall as a door and wound with copper. Its crack glows, and blue light flickers inside it. Cables run across the floor to a switchboard with a knife switch, and one cable goes up to the city's mains.
- **Chapter three.**
  - Miss Hale first. Her words change with what you told Crane (help, lie or walk) and with what you gave him (stud or coin: it's wired into the crack; the fake: nothing to hold on to).
  - Three finds: the wiring, the notebook (Crane knows whose granddaughter she is), and the crack.
  - At midnight, Crane and the choice: cut the power, let it open, or give the switch to Miss Hale. The ring goes dark whatever you choose. Crane is gone if he stepped through; Miss Hale is gone if she took the switch.
- **The ending.** The MISSION COMPLETE card shows all your fifth-mission decisions. Shaw's debrief changes with the ending, there's a new line on the timeline wall, and a last objective.
- **Fixes on the way:**
  - The id "hale-letter" was already used in the first mission, so it is now "ripple-letter". Without this, anyone who had read Hale's letter in 1888 would have jumped straight to New Year's Eve.
  - Ms. Vale's debrief with Shaw now steps aside for the new one.
  - The crane-gift choice at Hayes steps aside for the letter.

**Tested (one path, with a test save from just after chapter two: back door, coin, "help"):**
- Hayes's letter (the "help" lines), then the ring's New Year's Eve question, then the New Year's Eve street (heading and arrival note).
- Otto, Mrs. Dunne, the kitchen door, then the cellar (notice and objective).
- Miss Hale (the "help" and coin lines), the three finds (objective counts to 3), and Crane ("give the switch to Miss Hale"). The MISSION COMPLETE card shows the right text and four decisions. Afterwards Miss Hale is gone, Crane is still there, and the ring is dark.
- Up the stairs, home, Shaw's "hale" debrief, the last objective, and the timeline wall's new line.
- **Speed:** 60 fps on the PC both in the cellar (19 meshes drawn) and on the New Year's Eve street (46).
- The ground streamers were first too big and too bright. They are now smaller and duller (checked again).
- No duplicate interactable ids.
- The owner's local save was restored afterwards.

**Not tested:** the other endings ("cut" and "open"), the other chapter-two combinations (lie or walk, stud or fake), the phone, and the strict type check (it runs on GitHub when we upload).

---

## 49. Prototype 1.14 plan: "The Crystal" (the sixth mission begins, chapter one; drafted 2026-12-10, approved with the defaults the same day)

**Goal:** start the sixth mission with somewhere new and bright after the New York snow. Same rules: made in code, light enough for the phone, made-up people, one focused check per task.

**The story, in short:**
- **Back at Chronos: what came through.** Kade has studied the little crystal from Mr. Crane's watch. Where she gets it from depends on the last ending:
  - **cut:** Hayes's archive kept it;
  - **open:** Crane hands it over himself in room four, and you talk to him;
  - **Miss Hale:** it's the watch she threw onto the pad.
- **The crystal is the same stuff as the heart of the Chronos ring.** Nobody at Chronos ever asked where the ring's heart came from. Hayes's archive says: a mountain observatory in the Alps, summer 1905, where a made-up scientist, Dr. Ilse Brandt, grew crystals that "remembered light".
- **The Alps, August 1905 (a new place).** A sunny high meadow with cowbells, a wooden village station, a little funicular railway, pine trees and snowy peaks all round. At the top stands the observatory with its white dome.
- **Chapter one:**
  - talk your way up the mountain (the station master, a cheese-maker, a young guide);
  - three ways into the observatory: a delivery, a letter of introduction from Hayes, or the climbers' path;
  - meet Dr. Brandt among her crystals. She is kind and curious, and a little too pleased to see someone "from later".
  - On her wall hangs THE LEGACY's circle and line, drawn in chalk, as an idea she hasn't named yet.
- **The END OF CHAPTER ONE card.**

**What 1.14 builds:**

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **The crystal** | Kade, Hayes and Shaw (with Crane in room four on one ending); the ring offers "The Alps, August 1905"; a summer outfit. | One talk. |
| 2 | **The Alps** | The meadow, the station, the funicular, the peaks; a sunny sky. | Picture; speed. |
| 3 | **The observatory** | Inside the dome: the telescope, the crystal benches, the chalk wall. | Picture; speed. |
| 4 | **Chapter one** | The new people, the three ways in, Dr. Brandt, the chapter card. | One path, the card. |
| 5 | **1.14 test pass** | PC check, labels to 1.14, short evaluation; upload when you say so; your phone check. | |

**Questions for you (defaults in bold):**
1. **The Alps, summer 1905 (default)**, or somewhere else for the sixth mission?
2. **The mission is about where the Chronos ring's crystal came from (default)**, or something else?
3. **Three chapters like the last two missions (default)**, or shorter or longer?

---

## 50. Prototype 1.14 test pass (2026-12-10, on the PC)

**What was built:**
- **The new mission, THE CRYSTAL.**
  - Kade, upstairs, has the crystal from Mr. Crane's watch. How she got it depends on how New York ended. It's the same stuff as the heart of the Chronos ring.
  - If you let the ring open, Mr. Crane is at Chronos by the windows with a cup of tea, and you can talk to him.
  - Hayes has the bill of sale from 2031, a glass photograph of Dr. Brandt, and a letter of introduction for you.
  - The ring offers "The Alps, August 1905".
- **A summer outfit:** a tweed jacket and cap.
- **A new clear, sunny daylight** for the mountains. Every earlier outdoor place is foggy, warm or night.
- **Alpweg (new place).**
  - A flowery meadow, the wooden funicular station with its sign, the platform and the red car.
  - The track runs along the ground and straight up the Sonnhorn's green flank to the observatory.
  - A cheese hut with wheels of cheese, four cows with bells, a fence, pine trees, a signpost for the climbers' path, and snowy peaks all round.
- **The Sonnhorn Observatory (new place).** The dome from inside, the brass telescope on its pier, two benches of glowing crystals, and Dr. Brandt's desk and blackboard. The blackboard has her chalk sums and THE LEGACY's circle and line.
- **Chapter one:**
  - Herr Imboden the station master, Frau Zurbriggen the cheese-maker and Anni the guide.
  - Three ways up: as the cheese delivery, with Hayes's letter, or by the climbers' path.
  - Two things to look at: the crystals and the blackboard.
  - Dr. Brandt, whose first lines depend on how you came in.
  - The END OF CHAPTER ONE card.
- **Earlier talks step aside:** Kade's "what to bring" talk, Hayes's New Year letter, and THE SEVENTH RIPPLE's last objective all give way to the new mission.

**Tested (one path; test save just after New York's "let it open" ending):**
- Mr. Crane at Chronos, Kade (the "open" lines), Hayes, and the ring to the Alps (heading and arrival note).
- The three villagers, then "Show Herr Imboden Professor Hayes's letter", then the observatory.
- The two looks, then Dr. Brandt (the "letter" lines). The END OF CHAPTER ONE card shows the right text and decision, then the final objective.
- **Speed:** 60 fps on the PC on the meadow (27 meshes drawn) and in the observatory (17).
- **Fixed during the test:**
  - The mountain was first far too close and filled the whole sky. It's now a wide green flank, with the track lying on it.
  - The flowers looked like flat tiles; they're now small dots.
  - A cow stood in front of the arrival view.
  - The observatory was too dim.
  - The dome hid the room when the camera was outside it.
  - An editing slip left the blackboard blank.
  - One line said Hayes "won't be born for a hundred years" in 1905; it now says eighty.
- No duplicate interactable ids.
- The owner's local save was restored afterwards.

**Not tested:** the other two ways up (cheese, path), the other New York endings at Kade (cut, Miss Hale), the phone, and the strict type check (it runs on GitHub when we upload).

---

## 51. The road to the end (decided by the owner, 2026-12-10)

The game has a fixed end now. After THE CRYSTAL there are **two more missions, two chapters each**, and then the game is finished.

| Prototype | Mission | Chapter | Where |
|---|---|---|---|
| 1.14 | 6. THE CRYSTAL | one (built) | Alpweg and the Sonnhorn Observatory, August 1905 |
| 1.15 | 6. THE CRYSTAL | two | the Alps, 1905 (to be planned) |
| 1.16 | 6. THE CRYSTAL | three, the mission's end | the Alps, 1905 (to be planned) |
| 1.17 | 7. Rome | one | Rome, 44 BC |
| 1.18 | 7. Rome | two, the mission's end | Rome, 44 BC |
| 1.19 | 8. Berlin | one | Berlin, 1933 |
| 1.20 | 8. Berlin | two, the mission's end, and **the end of the game** | Berlin, 1933 |

**How we'll do it:**
- Each prototype is one chapter, planned and approved first, as before, with the same rules: made in code, light enough for the phone, one focused check per task, and uploads only when the owner says so.
- **Rome, 44 BC:** the oldest jump of all, far older than anything THE LEGACY or Chronos has touched. The story will be about the game's own made-up people at the edges of the famous days, never rewriting real history.
- **Berlin, 1933:** handled with care. Made-up people, a side story, no real leaders on screen, and nothing that makes light of what that year began.
- **The ending (1.20)** should bring the six earlier missions together: THE LEGACY, the crystal and the ring, and the choices the player made. The timeline wall then shows the final picture.
- Mission titles and the exact story of chapters 1.15–1.20 are planned one at a time, when we get there.

---

## 52. Cameos: real people from history (owner's request, 2026-12-10; built into 1.14)

Every mission gets one real historical figure, met in passing. Each asks one small question with **two answers**, and the answer leaves a small detail somewhere later in the game, at Chronos or in another place and time, for the player to spot and smile at. Nothing that changes the story, and nothing that rewrites what really happened to them. The code is in `src/cameos.ts`.

| Mission | Who, where | The question | What it leaves behind |
|---|---|---|---|
| 1. London 1888 | Dr. Arthur Conan Doyle, in the street near where you arrive | What should his detective wear on his head: a deerstalker or a top hat? | That hat sits on Professor Hayes's globe at Chronos (look at it). |
| 2. Paris 1889 | Gustave Eiffel, on the Champ de Mars | Keep the tower red, or paint it golden yellow? | A little tin Eiffel Tower in that colour on the bar of the Golden Hour, New York 1925 (look at it; Frankie explains). |
| 3. Lisbon 1908 | Fernando Pessoa, near Dona Amélia's café | Sign his poems with his own name, or invent other poets? | On Hayes's reading table: one book (Mensagem), or four books by four poets who are all him. |
| 4. Venice 1912 | Mariano Fortuny, in the square near where you arrive | His new silk lamp: ruby red or sea green? | That lamp glows at the end of the board table, upstairs at Chronos. |
| 5. New York 1925 | Harry Houdini, in the street near where you arrive | Pick a card: the ace of hearts or the queen of spades? | That card is tucked into Dr. Brandt's blackboard in the Alps, 1905, twenty years earlier. |
| 6. The Alps 1905 (1.15–1.16) | planned: a young patent clerk from Bern on holiday (Albert Einstein, 1905) | to be written with the chapter | |
| 7. Rome 44 BC (1.17–1.18) | planned: Cicero | to be written with the chapter | |
| 8. Berlin 1933 (1.19–1.20) | planned: a scientist or artist (for example Lise Meitner); no political leaders on screen | to be written with the chapter | |

**Checked on the PC:** all five cameos talk, record their answer in the journal, and their detail appears in the right place with its look text; no duplicate ids; the hat on Hayes's globe looked right. The owner's save was restored. **Not checked:** how each cameo looks standing in its street (positions checked by numbers, not by eye), and the phone.

**From now on (owner, 2026-12-10):** no more waiting for plan or test approvals. Chapters are planned in this file for the record and built straight away, with only a quick check. Uploads still only when the owner says.

---

## 53. Prototype 1.15, "The Night of the Shooting Stars" (THE CRYSTAL, chapter two; built and checked 2026-12-10)

Built straight away, without a separate approval, as the owner now prefers.

**The story:**
- At the end of chapter one, Dr. Brandt asks you to come back after dark. When you go down the mountain, night falls on Alpweg: the Perseids, a sky full of stars and falling stars, a lantern on the platform, lit windows, and the observatory's dome glowing blue on the mountain.
- **Ask around (3):** a gentleman from Berlin, in a grey coat and hat, came up on the last car with a heavy case and paid in gold (Herr Imboden). He has taken the bed in Frau Zurbriggen's hut and gone up the climbers' path with a lantern; the door isn't locked (Frau Zurbriggen). He went up in the dark without a rope, watching a little glowing watch (Anni).
- **Frau Zurbriggen's hut (new place):** a low larch room with a copper cauldron over the hearth, shelves of cheese wheels, a table with a candle, and the bed she lets out. Three things to look at:
  - his case, with THE LEGACY's mark by the lock and twelve empty velvet slots for crystals;
  - a letter from the "Gesellschaft des Erbes, Berlin" (the Society of the Legacy): get crystal no. 14 by any means, don't harm or tell her, the rest may be destroyed;
  - his coat, with a Berlin ticket, a card that says only VOSS, and the same glass photograph of Dr. Brandt that Hayes keeps.
- **Herr Voss at the observatory:** he knows you're from Chronos, and says one side or the other always gets the crystal in the end: "Ask your Professor Hayes who he bought his from."
- **The decision (Dr. Brandt):** tell her the truth about yourself and him, show her only his letter, or tell her to sell him number fourteen. Then the END OF CHAPTER TWO card. Chapter three (1.16) will follow from it.
- **The Einstein cameo (section 52):** on the night meadow, a young patent clerk from Bern watching the stars asks whether to get his hair cut before going home. The answer decides the poster of him by the ring at Chronos (wild hair, or neatly combed).

**Checked on the PC (one path: Hayes's letter, then "tell her the truth"):** night falls on leaving the observatory with its notice; the three talks, the hut and its three finds, Voss, the decision, the card and the final objective all work; Einstein's answer is recorded; no duplicate ids; 60 fps. One look at the night meadow; afterwards the stars were made a bit bigger and the night a bit lighter (not looked at again). The owner's save was restored.

**Not checked:** the other two decisions, the poster at Chronos by eye, and the phone.

---

## 54. Prototype 1.16, "The Dawn" (THE CRYSTAL, chapter three and the mission's end; built and checked 2026-12-10)

**The story:**
- After chapter two, Dr. Brandt asks you to wait with her for the dawn. The night passes behind a fade (coffee, the last shooting stars). The observatory and the meadow now have a **dawn** look: a rose-and-gold sky, a warm haze, and the crystals blazing.
- **The experiment:** the first sunlight goes through the slit onto crystal nine. Every crystal blazes (and number fourteen too, through her desk, unless she sold it). The stud in your cuff picks up the Chronos technician's voice from 2048. Dr. Brandt understands: her crystal is the heart of your door, across years.
- **Dr. Brandt's last talk.** If she sold number fourteen, she says goodbye. Otherwise you decide who keeps it until 2031: **Anni** ("the mountain is lock enough", in a cheese box) or **Dr. Brandt herself**.
- **Home to Chronos:** Hayes rereads the 2031 bill of sale, and it has always said:
  - the estate of Anni, mountain guide, 1888–1981 (it came in a cheese box); or
  - the Brandt family, with a 1905 note to "the Professor Hayes who sent the letter"; or
  - a Zürich lawyer, and in the small print **THE LEGACY** (Gesellschaft des Erbes, Berlin).
  
  "Berlin. It always comes back to Berlin." Then the **THE CRYSTAL · MISSION COMPLETE** card, a new line on the timeline wall, and the final objective pointing to the two missions left.

**Checked on the PC (one path: truth, then Anni):** dawn, the experiment, the choice, the jump home, Hayes, the mission card and its three decisions, the final objective; no duplicate ids; 60 fps at Chronos. The owner's save was restored.

**Not checked:** the dawn sky by eye, the "sell" and "keep it herself" endings, the timeline wall text, and the phone.

---

## 55. Prototype 1.17, "The Day Before the Ides" (THE IDES, chapter one; built and checked 2026-12-10)

The seventh mission, **THE IDES**. Like every mission, it keeps to made-up people at the edges of real events: Julius Caesar is never on screen, and nothing changes what happened on the Ides of March.

**The story:**
- **At Chronos:** when Dr. Brandt's dawn lit her crystals, the ring heard a third, much older crystal answer: Rome, 14 March 44 BC (Dr. Kade, upstairs). Hayes gives you his oldest coin, a Roman denarius from the Forum with THE LEGACY's circle and line where a head should be, and a warning to stay away from the theatre of Pompey. The ring offers "Rome, March 44 BC". THE CRYSTAL's last objective now points to Kade.
- **Rome (new place):** a street by the Forum on a warm spring morning. Tall plastered houses in ochre, terracotta, cream and rose; shops at street level with brick counters (bread, fruit, wine jars) and striped awnings; a marble fountain; a white temple with six columns and a pediment at the south end; a brick arch at the north end. **New outfit:** an off-white tunic with a red cloak.
- **Ask around (3):**
  - Felix the baker: Lycus the Greek sold a stone yesterday for a fortune.
  - Marcus, a boy at the fountain: a woman in a grey cloak appeared under the arch in a flash at dawn, and paid him to keep quiet with a coin bearing the mark.
  - Drusilla at the wine shop: the foreign woman rents her upstairs room, and writes at night on a glowing piece of glass.
- **Lycus, the seller of stones:** the glowing stones come from a cave beyond the Alps. The woman in grey bought one of his two and wrote down where they come from. **The decision:** buy his last stone with Hayes's coin (which turns out to be one of hers: a coin going round in a two-thousand-year circle), tell him to hide it, or ask him to whistle when she comes back at dusk. Then the END OF CHAPTER ONE card.
- **The Cicero cameo (section 52):** on the temple steps, Cicero asks which line about history people should remember: "the teacher of life" or "the witness of the ages". The answer is cut into a steel plate under the Chronos mark, over the staff door: HISTORIA MAGISTRA VITAE or HISTORIA TESTIS TEMPORUM (look at it).

**Checked on the PC (one path: the coin):** Kade, Hayes, the ring, arrival and outfit, the three talks, Cicero, Lycus, the card and the final objective; no duplicate ids; 60 fps in the street (34 meshes drawn); one look at the street. Fixed on the way: the journal stayed on THE CRYSTAL's last line, so it now hands over to THE IDES. The owner's save was restored.

**Not checked:** the other two decisions at Lycus, the motto at Chronos by eye, and the phone.

---

## 56. Prototype 1.18, "The Woman in Grey" (THE IDES, chapter two; built and checked 2026-12-10)

The end of the seventh mission. Caesar still never appears, and the Ides happen exactly as they always did.

**The story:**
- **Dusk:** wait at the fountain (with Lycus's two-note whistle if you asked for it) and the street turns to dusk: an orange and violet sky, oil lamps lit in the shops. Drusilla says the woman is back upstairs, and that the door at the top of the back stairs doesn't lock.
- **The room over the wine shop (new room):** a bed, a chest, a table with an oil lamp, a glowing glass tablet, and Lycus's stone in a little brass cage. By the window: **Dr. Hedda Wolff**, historian, of the Gesellschaft des Erbes, Berlin (THE LEGACY, in its own words). She has heard the Chronos ring for years, she knows where the stones come from now (a cave beyond the Alps), and her words change with what you did with Lycus.
- **The decision:** tell her what the stones did in 1905 (she leaves the stone and goes home without it), take the stone while she talks ("Berlin will be ready for you"), or let her go and read her glass: Berlin, 30 January 1933. Then the **THE IDES · MISSION COMPLETE** card, and a last look at her table.
- **Home:** Hayes has her book on Roman coins (Berlin, 1932). She went home to Berlin, 30 January 1933, where the Gesellschaft began. One more jump. The timeline wall gets an entry for each of the three endings.

**Checked on the PC (one path: the whistle, then read her glass):** dusk, Drusilla, the stairs, Dr. Wolff, the card, the table, the way home and Hayes, the final objective; no duplicate ids; 60 fps; one look at the street at dusk. The owner's save was restored.

**Not checked:** the other two decisions with Dr. Wolff, the room by eye, and the phone.

---

## 57. Prototype 1.19, "Tonight the Door Opens" (THE LEGACY, chapter one; built and checked 2026-12-10)

The eighth and last mission, **THE LEGACY**. Berlin, the evening of 30 January 1933. The game keeps to made-up people in a quiet street: no politicians, no flags or party symbols on screen. The day's events are only a glow of torches in the eastern sky and what people say about it.

**The story:**
- **At Chronos:** after Hayes's Rome debrief, the ring offers "Berlin, January 1933". THE IDES's last objective now points there.
- **Berlin (new place):** a street in Charlottenburg on a freezing evening. Tall grey and cream houses with lit windows, old snow on the kerbs, gas lamps, a café with a long lit window and a red awning, a green newspaper kiosk, an advertising column, a black taxi with a yellow band. At the south end, behind iron railings and a shut gate, the dark stone house of the Gesellschaft des Erbes, with a brass plate and THE LEGACY's mark. **New outfit:** a long navy overcoat and a grey trilby.
- **Ask around (3):**
  - Otto at the kiosk: black cars all evening; the old Professor comes at nine.
  - Liesl, a waitress outside the café: Dr. Hedda Wolff was there today. What she did depends on the Rome ending: she left a note ("They are going to open the old ring. I'm sorry. H.W."), she was furious, or she was waiting for you.
  - Herr Krüger, a taxi driver: Professor Matthias Lenz founded the Gesellschaft in 1889 after the Paris exhibition, and tonight he said "tonight the door opens".
- **Paul Adler, a junior archivist** by the gate: there's a ring in the cellar that hums, and tonight the Professor means to use it to make history go the Gesellschaft's way, every year. **The decision:** go in at nine as his guest, take his key to the archive door, or take his membership card and send him home. Then the END OF CHAPTER ONE card.
- **The Lise Meitner cameo (section 52):** by the advertising column, sketching on the back of a Brahms concert ticket. Is the heart of an atom like a little solar system, or a wobbling drop of water? The ticket ends up framed at Chronos beside the Einstein poster. The drop is a nod to how she and her nephew explained fission in 1938.

**Checked on the PC (one path: Rome's "persuade" ending, then the card):** ring, arrival, outfit, the three talks, the gate, Meitner, Adler, the card, Adler going home, the final objective; no duplicate ids; 60 fps (20 meshes drawn); looked at the street twice and lightened it (more ambient light, less fog, lighter stone on the house).

**Not checked:** the guest and key decisions, Liesl's other two lines, the framed sketch at Chronos by eye, and the phone.

**Next (1.20, the end of the game):** inside the house at nine. The cellar ring, Professor Lenz, and everything tied together (the 1889 Paris exhibition, the pocket watch from New York, Brandt's crystals, Hayes's coin, Hedda Wolff), with a final choice and the ending.

---

## 58. Prototype 1.20, "The Door" (THE LEGACY, chapter two: the end of the game; built and checked 2026-12-10)

The last chapter. Everything that THE LEGACY did across the game comes back to one man and one ring.

**The story:**
- **Nine o'clock:** at the gate, Paul Adler's help decides how you get in: as his guest, or with his card, through the front door into the hall; or with his key, through the archive door straight down to the cellar.
- **The hall (new room):** oak panelling, a long green table with glasses, a fire, bookcases. Over the fireplace, a photograph: **Paris, May 1889**, Céleste Vautrin beside her machine, and beside her the young Matthias Lenz in a grey suit with a gold ring: "the founding" (its last line changes with what you did with her crystal heart). The members toast "to the door"; one has come from the Heritage Club in New York. **Dr. Hedda Wolff** is there if Rome ended with "take" or "read", and talks to you.
- **The cellar (new room):** brick vaults, crates, and the great ring: three metres of dark metal riveted from a dozen pieces (one stamped HERITAGE CLUB · N.Y.), humming, with a glowing stone at the top.
- **Professor Matthias Lenz:** the gentleman with the gold ring in Whitechapel in 1888 and the man in grey in Paris in 1889. He saw Chronos for one second through Céleste's machine and spent 44 years building his own ring, using the Heritage Club, Herr Voss and Hedda Wolff. Tonight he means to look ahead and send back word, every year, to steer history: "history in the hands of historians". **The final decision:** smash the stone; take the whole ring home to Chronos ("Chronos inherits it: that is the legacy"); or let him look, and show him Berlin in 1945, so that he closes the ring himself and gives you the stone ("Tell them I looked"). Then the **THE LEGACY · MISSION COMPLETE** card.
- **Home, and the end:** Hayes's last debrief changes with the ending. It closes with the timeline wall ("the big things all happened... the small things are what you changed") and a wink about Alexandria. Then **THE BUTTERFLY (D)EFFECT · THE END** card, which recalls your own choices from across the game (Ada, Céleste's heart, Mr. Crane, the Brandt crystal, Hedda Wolff). The last objective thanks the player and leaves the world open to explore. The timeline wall gets an entry for each ending.

**Checked on the PC (one path: guest, Hedda "read", then "show"):** the gate, the hall (photograph, members, Hedda), the stairs, the cellar and ring, Lenz, the mission card, signalling home, Hayes, THE END card and the final objective; 60 fps; one look at the cellar. Fixed on the way: two new ids clashed with older rooms (renamed), and one quote in Lenz's lines would have been cut off. The owner's save was restored.

**Not checked:** the key and card ways in, the break and keep endings (and the ring vanishing on keep), the hall by eye, and the phone. The strict type check runs on the GitHub upload.

---

## 10. Change log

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
- **2026-12-06 (upload):** 0.3 tasks 1–3 and the RUN removal were uploaded in two commits. Build #6, including the TypeScript check, passed, and the play link runs this version.
- **2026-12-06 (0.3 task 4, local only):** The newspaper office interior.
  - **Areas:** a new `areas.ts` describes each place: its walls, round obstacles, furniture blocks, floor height, camera box (including a ceiling) and lighting. Collisions and camera limits now come from the current area instead of being fixed to the street. The street's limits are exactly as before. Furniture blocks are a new kind of collision (rectangles you slide along).
  - **The room:** "THE EAST LONDON GAZETTE · 1888", 10 × 7 m, in `interior.ts`. It has:
    - floorboards, green wallpaper and a smoky ceiling;
    - the street door with its frame;
    - the editor's desk with drawers, papers, an inkwell and the note;
    - a chair, bookshelves full of books and a filing cabinet;
    - a counter stacked with newspapers and a framed front page;
    - a hanging lamp with a warm light.

    It's built 100 m away from the street, out of sight, and its pieces are merged like the street's, so it's still about 20 draw calls.
  - **One-sided walls:** the room's walls are only visible from inside. In tight spots where the camera is squeezed behind a wall, it sees through into the room instead of showing a blank wall, the same way the street buildings behave.
  - **Doors:** "ENTER THE GAZETTE OFFICE" on the office front and "LEAVE THE OFFICE" inside. Going through fades to black (0.4 s), moves you, points the camera the way you're walking, and fades back. The top-right label changes, and the lighting switches: inside, the daylight is off, the general light is dimmer and the desk lamp is on. You arrive outside the door's range, so it doesn't trigger twice. Door markers stay bright, because you can always use doors.
  - **Story:** the editor's note (3 pages, signed J. Whitcombe) says the circle-and-line mark is the sign of **THE LEGACY** (the secret organisation in the brief) and names Hale, the stranger asking about "the girl who saw too much". It becomes clue 3. The objectives now continue to "Find Mr. Hale, the stranger who has been asking questions." That leads into task 5. "Look around the newspaper office" also completes if you read the note before seeing the plaque.
  - **Small fixes found while testing:**
    - The plaque's range is now 2.2 m, so it doesn't compete with the door.
    - The character only fades when the camera is closer than 1.8 m, so the over-the-shoulder view inside stays solid.
    - Markers that come within 1.2 m of the camera are hidden, so they don't fill the screen.
  - **Tested (PC and phone emulation, no errors):**
    - The street's walls and pavement are unchanged.
    - The door fade, location, lighting and arrival position are all correct, in and out.
    - The desk blocks you.
    - The note has 3 pages, and clue 3 is added.
    - The full mission in order moves the objective through all 4 steps.
    - Still 60 FPS and about 20 draw calls.
  - **Not yet judged:** how cramped the camera feels inside. Try it, and if needed I can make interiors use a closer default zoom.
- **2026-12-06 (0.3, task 5: a second person and one choice):**
  - **Thomas Pike, the clerk,** stands at the back of the Gazette office in a waistcoat and shirt sleeves, with no hat. He breathes, glances around on his own timing, turns to face you, and you can't walk through him. People are now made by one shared function (`createPerson` in `people.ts`), so adding someone new is one line.
  - **Dialogue choices:** a conversation page can now be a question with answer buttons instead of CONTINUE. On PC, press **1** or **2** or click. On a phone, tap the answer. E or INTERACT can't skip a question. On small phones, the question box sits lower, and the joystick and INTERACT button hide while it's open (they do nothing then), so nothing overlaps.
  - **The choice:** he asks who you are and why you want Hale.
    - **Tell the truth:** he trusts you and says Hale lodges at the lodging house across the street.
    - **Lie (a reporter from The Star):** he doesn't believe you and sends you to the Red Lion public house, and he may be lying.

    Each answer gives a different clue and a different next objective. Talking to him again gives a short line that also depends on your answer.
  - **Journal:** a new **DECISIONS** section lists the choices you've made, for example "You lied to Thomas Pike…". Objective 4 is now "Find out where Mr. Hale is. Someone at the Gazette may know him.", and it completes when you've talked to Pike. Objective 5 is either "Look for Mr. Hale at the lodging house across the street." or "…at the Red Lion public house.". Neither place exists yet: that's for a later prototype.
  - **Tested** (honest answer on PC with a mouse click; lie on 740×360 phone emulation with the 2 key and INTERACT taps; no errors):
    - Both branches give the right replies, clue, decision and objective.
    - Pressing another number after answering is ignored.
    - The repeat lines match the answer.
    - The office runs at 60 FPS with 25 draw calls (the clerk adds a few).
  - **Testing note:** the local test page now has a test-only hook that lets test scripts move the player directly. It is never part of the game or the upload.
- **2026-12-06 (0.3, task 6: saving progress):**
  - **What is saved:** clues, decisions, your answers, what you've already read or talked to, which place you're in (street or office), and where you're standing. It's kept in this browser on this device (`localStorage`: free, no server, no account). A different browser or phone has its own separate save.
  - **When it saves:**
    - when something new goes in the journal;
    - after every door;
    - every 3 seconds (your position);
    - when the page is hidden or closed.
  - **Coming back:** reloading puts you back in the same place, with the same objective and journal. Things you've already read keep their dimmed markers, and the clerk gives his short "repeat" line. If you had found anything, a "WELCOME BACK" note says how to start again.
  - **NEW GAME:** a new button in the journal. It needs two presses ("ERASE PROGRESS? PRESS AGAIN"), and it changes back after 4 seconds or when the journal closes, so it can't be hit by accident. It wipes the save and restarts at the beginning of the street.
  - **Safety:**
    - A damaged or old-format save is ignored, and the game starts fresh instead of breaking.
    - If the browser blocks storage (some private modes), the game still runs, it just doesn't save.
    - A restored position is pushed out of walls and furniture, in case a room changes in a later version.
  - **Tested (PC and 740×360 phone emulation, no errors):**
    - Played the resident, went into the office and lied to the clerk, then reloaded. The office, position, 2 clues, the decision, the objective and the clerk's repeat line all came back.
    - NEW GAME: one press only changes the button, and closing the journal resets it. Two presses restart at the street with nothing saved.
    - A deliberately broken save starts a fresh game.
  - **Not tested:** a real phone, where closing the browser app should also save. Worth a check during the 0.3 test pass.
- **2026-12-06 (0.3, task 7: test pass, part 1):** The labels now say Prototype 0.3. Claude's PC and phone-size checks all passed (see the 0.3 testing checklist in section 6). The real-phone checks and feel scores are waiting for the owner, and need the upload first. The 0.3 Go / No-Go evaluation follows once they're in.
- **2026-12-06 (upload: build #8):** Tasks 4–7 are uploaded in 2 commits: the 15 `src` files, then `index.html` and this plan. Build #7 was cancelled only because #8 replaced it. #8 passed, including the type check. The play link shows "PROTOTYPE 0.3 · DEV", loads in 0.9 s with no console errors, and runs at 60 FPS with 20 draw calls. The journal opens and closes.
- **2026-12-06 (0.3 evaluation):** The owner tested 0.3 on their phone ("all good", no figures). The 0.3 checklist is marked passed on their word. The written Go / No-Go evaluation is in section 7 (decision: GO, start Stage C in small steps), and the Prototype 0.4 plan is in section 8 (waiting for approval). The change log moved to section 9.
- **2026-12-06 (0.4 plan approved; task 1: keep the test tools safe):**
  - The local test server and test page builder now live in the project, in `tools/`, with a `tools/README.md` explaining how to start them. Before, they were in a temporary folder that a reboot could wipe. Claude's "local-test" launcher points there.
  - The test page is written to the Windows temp folder, so nothing extra ends up in the project.
  - Fixed a harmless error line in the server log: the app's check request ("HEAD") was being sent a body.
  - **Tested:** the server starts from the project with a clean log, the game loads with no errors, and project files are served for uploads. Missing files return "not found", and paths outside the project are refused.
  - The game itself is unchanged.
- **2026-12-06 (0.4, task 2: mission outline, draft):**
  - Wrote `docs/MISSION_MISSING_WITNESS.md`: the first chapter of The Missing Witness. It covers the people (Hale, Mrs. Pell, Oakley, Nell, the never-seen Ada Finch), the three places on the existing street, both paths step by step with draft lines, the clues and objectives, what's saved, where the chapter ends, and a note on real history.
  - The lie path is "worse but recoverable": Hale flees and distrusts you, but his letter (and Mrs. Pell, if you finally tell her the truth) keeps the story going.
  - **Waiting for the owner's approval** and answers to the 5 questions at the end (defaults are used otherwise). No code changed.
- **2026-12-06 (0.4, task 2 approved):** The owner approved the mission outline with the defaults for all 5 questions:
  - the lie path is worse but recoverable;
  - Hale is an ex-sergeant;
  - Ada is a 15-year-old match girl;
  - the Observer hint stays;
  - the second choice with Hale stays.
- **2026-12-06 (0.4, task 3: room builder):**
  - **New `rooms.ts`:** a room is now a short recipe, and `buildRoom()` makes it. The recipe gives the size, floor/wall/ceiling colours, doors (on any wall, at any position), hanging lamps, a furniture list and walls with skirting. From that, the builder creates:
    - the one-sided walls;
    - the doors with frames;
    - the lamps and their lights;
    - the furniture collisions (any box can be marked "solid");
    - the camera limits;
    - the merged meshes.

    For each door it also works out where you stand to use it, where you appear coming in, and which way you face.
  - **`interior.ts`** now holds only the room recipes. The Gazette office is rebuilt with the recipe, with its furniture unchanged. Rooms get their own spot in the world (planned 30 m apart).
  - **Doors** are now drawn on a solid wall rather than in a gap. It looks the same.
  - **Lamps:** going through a door now switches off the lamps of the place you leave and switches on those of the place you enter. Any new room lights up by itself, with no list to update.
  - **Tested:**
    - All the office's numbers (walls, camera limits, 5 furniture blocks, entrance, exit, note spot) are identical to before.
    - Before-and-after pictures from two fixed views match.
    - Entering and leaving through the real doors works, and the lamp switches on and off correctly.
    - 60 FPS and 26 draw calls in the office.
    - A throwaway test room with a door on each wall placed every door correctly and lit itself.
    - No errors.
  - **Found for task 4:** in a small room (4 m deep, arriving 1.5 m from the door), the camera ends up squeezed right behind the character, who fades out. The lodging house hallway must be at least about 6 m long, or get a closer camera setting for small rooms.
  - **Test tools:** the test-only hook can now build a throwaway room (`buildRoom`) for tests like this.
- **2026-12-06 (0.4, task 4: the lodging house):**
  - **Two new rooms:**
    - Mrs. Pell's hallway (7 × 3.4 m, rose wallpaper) with a table, hat stand, stairs and banister.
    - Hale's room upstairs (5.6 × 5 m) with a bed, a table of papers and a map, a cold fireplace and a wardrobe.
    - The street door is the lodging house's door. The hallway's stairs door takes you up, and going back down lands you at the foot of the stairs.
  - **Two new people:** Mrs. Pell, the landlady (a dress, a little shorter), and Mr. Hale (a long overcoat, a little taller).
  - **What happens depends on your answer to Pike, and it's saved:**
    - **Before you meet Pike:** Pell says the rooms are all let and won't let you up the stairs. Nothing is recorded.
    - **Honest with Pike:** Pell sends you up. Hale is there. He tells you the missing witness is Ada Finch, a 15-year-old match girl. If you read the editor's note, he asks whether you'll share what you found. Sharing gives an extra clue (the river), and keeping it to yourself doesn't.
    - **Lied to Pike:** Pike warned Pell, and Hale has fled. Pell asks what you have to say. Telling her the truth gives the river clue, and saying nothing doesn't. Upstairs the room is empty. A half-burnt letter in the fireplace names Ada Finch.
    - **Both paths** end with the objective "Find Ada Finch before THE LEGACY does." and an "END OF CHAPTER ONE" card, which you can close to keep exploring.
  - **The objective list follows the path.** Honest path: lodging house, then Hale. Lie path: the Red Lion (built in task 5), then the lodging house, then Hale's room.
  - **The story system learned three things** (so later people are cheap to add):
    - lines that depend on earlier answers;
    - a "not yet" reply that records nothing;
    - people who aren't there at all on some paths.
  - **Bug fixed:** going through a door re-recorded the clue from the last answer you picked. This is why the 0.3 checklist said 5 clues instead of 4 (correction added in section 6). **The 0.3 play link still has this bug**: Pike's clue appears twice. It is harmless but untidy, and goes away with the next upload.
  - **Camera:** you now arrive further into the hallway (3.2 m) and into Hale's room (2.9 m), so the camera fits behind you instead of hugging your back.
  - **Tested on PC (local test page):**
    - All four paths, from a new game each time:
      - honest + share: 6 clues;
      - honest + keep: 5 clues;
      - lie + truth to Pell: 6 clues;
      - lie + silent: 5 clues.

      Each path checked the right lines, decisions, objectives, Hale present or absent, the letter only on the lie path, the card shown once, and the repeat lines.
    - Reloading inside Hale's room puts you back in the same spot with everything kept, Hale still absent on the lie path, and the card not shown again.
    - Walking for real from the street door past Pell to the stairs works.
    - Phone size (740×360): the card, Pell's question and the room view fit without overlaps.
    - 60 FPS. Draw calls: 45 in the hallway (the busiest so far), 23 in Hale's room, 15 in the street. No errors.
  - **Not tested yet:** a real phone.
- **2026-12-06 (0.4, task 5: the Red Lion):**
  - **A new room:** the Red Lion public house (9 × 6 m, oxblood panelling), entered through its street door on the west side of the street. Inside:
    - a bar counter you can't get behind, with shelves of bottles, a mirror and beer pumps;
    - two tables with stools, a high-backed bench and barrels;
    - a painted red lion and a dartboard;
    - one lamp over a table and one behind the bar (never between you and the barman).
  - **Three new people,** each with a new look:
    - **Sam Oakley,** the barman: a long apron, big.
    - **A docker** at a table, with his cap on.
    - **A woman at the bar** in a green shawl, small.
  - **What happens depends on your answer to Pike:**
    - **Before you meet Pike:** Oakley just tells you to buy a drink or move along. Nothing is recorded.
    - **Lied to Pike:** Oakley says Pike's boy came running and Hale left in a hurry. For the price of a drink, he tells you Hale lodges with Mrs. Pell. You get a new clue, and the objective moves on to "Look for Mr. Hale at the lodging house across the street.". The woman at the bar backs up his story.
    - **Honest with Pike:** Oakley says Hale went home early, expecting company. There's no clue, and the objective doesn't change (Pike already told you where Hale is).
    - **Repeat lines** depend on the path. The docker has one line, which is the same on every path.
  - **The story system learned one more thing:** a clue can depend on the path (Oakley's clue exists only if you lied).
  - **Adjusted while testing:**
    - The woman at the bar was moved to the end of the counter, and her talk range shortened, so standing at the bar talks to Oakley, not her.
    - A lamp was moved from the front of the bar, where it hid Oakley's face from the camera.
  - **Tested on PC (local test page), from a new game each time:**
    - **Before Pike:** Oakley's "not yet" line records nothing.
    - **Lie path, start to finish:** Red Lion (clue 5), then lodging house, then Hale's room, then the chapter card. The objectives run 5 → 6 → 7 → 8 in order. That's 7 clues if you tell Pell the truth.
    - **Honest path in the pub:** 4 clues, the objective is unchanged, and the repeat line works.
    - **Walking and collisions:** walking for real from the door to the bar works. The counter stops you, and leaving puts you back outside the pub.
    - **Prompts along the bar:** the woman at the south end, Oakley along the middle.
    - **Reloading inside the pub:** same spot, same journal, and the lamps are on.
    - **Phone size (740×360):** the room, the people and the prompts fit.
    - **Performance:** 60 FPS. 39 draw calls in the pub, 15 in the street. No errors.
  - **New check: TypeScript type check in the browser.** Node isn't installed, so I ran the TypeScript compiler in the test page over all 20 source files, with the project's settings. Result: 0 errors. Two mistakes planted on purpose were both caught. Babylon's own types are loosened in this check, so GitHub's build on upload is still the final word.
  - **Not tested yet:** a real phone.
- **2026-12-06 (0.4, task 6: life in the street):**
  - **Four new people in the street,** each with a different height, build, colours and headwear:
    - **A costermonger** (fruit seller) by his barrow of apples, on the left pavement: stout, mustard jacket, flat cap.
    - **An old sailor** leaning on the chandler's wall: navy pea coat, cap, grey beard.
    - **Nell, a match girl,** by the lamp on the right pavement: small and slight, brown shawl, tray of matches.
    - **A constable on his rounds:** tall, dark blue uniform and helmet. He walks slowly up and down the right pavement, stops and turns to you when you come near, and walks on when you leave. His marker follows him.
  - **Their lines:** two short lines each, with no clue, except Nell.
  - **Nell's optional clue:**
    - **Before you know Ada's name,** she only sells matches and complains about the factory. Nothing is recorded.
    - **After you know Ada's name** (from Hale or from his letter), she says Ada hasn't been home in four nights, and that "the men with the ring" paid Ada's foreman. That's an extra clue on either path.
  - **Painted shop signs** over all six doors:
    - The Red Lion
    - Lodgings · Mrs. D. Pell
    - J. Moss · Chandler
    - Tailor & Draper
    - Pawnbroker
    - The East London Gazette

    All six are drawn on one picture, so together they cost one draw call. The door markers were lowered below the signs.
  - **Characters can now vary more:** build (stout or slight), a flat cap or a constable's helmet, a beard, a tray. A simple patrol makes someone walk between two points.
  - **Performance problem found and fixed:**
    - Measuring frame cost looking *up* the street showed **147 draw calls** (against 53 looking down it).
    - The cause had been there since the office was added: the rooms are built beyond the north end of the street, and the game drew them (and their people) even though fog hides them. My earlier "15 draw calls in the street" figures were all taken looking down the street, so they missed this.
    - Now only the place you're in is drawn, and markers more than 25 m away are hidden.
    - Draw calls now:

      | Place | Draw calls |
      |---|---|
      | Street | 52–55 (both directions, with the new people) |
      | Office | 26 |
      | Lodging hallway | 23 (was 45: it was drawing other rooms too) |
      | Hale's room | 23 |
      | Red Lion | 39 |
  - **Tested on PC (local test page):**
    - Every new person's lines and prompt work.
    - The constable walks about 1 m/s, stops when you're near, and his marker stays on him.
    - The barrow stops you.
    - Nell gives nothing before you know Ada's name. Afterwards she gives the clue once, on the honest path (6 clues) and on the lie path (7 clues), and her repeat line works after a reload.
    - Both full story paths still work.
    - All six signs read correctly, not mirrored, on both sides of the street.
    - Phone size (740×360): fits.
    - 60 FPS everywhere. No errors. The browser type check gives 0 errors.
  - **Worth knowing:** the first objective, "Ask the locals…", still completes only with the resident (the man in the maroon coat on the road), even though there are now more locals. Talking to the others doesn't block anything.
  - **Not tested yet:** a real phone. The street now has the most people, so it's the place to read the FPS number in task 8.
- **2026-12-06 (upload of 0.4 tasks 1–6):**
  - Uploaded to GitHub: the `src` folder, `tools`, `docs/MISSION_MISSING_WITNESS.md`, `index.html` and this file.
  - The label now reads "PROTOTYPE 0.4 · DEV" (0.4 is still in progress: sound and the test pass remain).
- **2026-12-06 (0.4, task 7: sound):**
  - **New `sound.ts`.** All sound is made in code with the browser's Web Audio, so there are no files to download or license, and nothing is added to the download size. This is a change from the plan, which said "CC0 files".
  - **What you hear:**
    - Outdoors: a low street murmur, with a distant horse and cart now and then (every 14–26 s).
    - Indoors: the murmur is muffled and quieter.
    - Going through a door: a knock and a low thud.
    - A new clue in the journal: a soft two-note chime.
  - **Rules:** nothing plays until your first tap or key. The **SOUND ON/OFF** button (next to FULL SCREEN) or the **M** key mutes it, and the choice is remembered.
  - **Tested (PC, short check):** the audio starts after a real click. Doors and clues trigger their sounds with no errors. The button and M both toggle and remember the setting. The button sits next to FULL SCREEN.
  - **Not checked:** how it actually sounds (Claude can't listen), and the phone. Both are for the owner in task 8.
- **2026-12-06 (0.4, task 8: test pass, PC part):** Both full paths, reload and type check all passed. The checklist, the phone items for the owner, and the evaluation are in section 9 (the change log moved to section 10).
- **2026-12-06 (upload of 0.4 tasks 7–8):** `src/sound.ts`, `src/main.ts`, `src/style.css`, `index.html` and this file. The play link now has sound and is ready for the owner's phone check (section 9).
- **2026-12-06 (fix: squashed picture on iPhone in landscape):** The owner plays it as a home-screen app on iPhone. After turning the phone, the 3D picture kept its old portrait shape and looked squashed, because iOS sends the "resize" signal before the page has its new size. The game now checks the canvas size every frame and refits when it changes. Checked on PC by changing the canvas size with no resize signal: the picture followed (300×600, then 800×370). Not yet checked on the iPhone.
- **2026-12-06 (upload of the iPhone fix):** `src/main.ts` and this file. Build #16 passed, and the live page refits the picture.
- **2026-12-06 (0.4 closed):** The owner's iPhone check: "looks good" (no FPS figure). 0.4 is GO. The draft 0.5 "Look and feel" plan is in section 11.
- **2026-12-06 (0.5 plan approved; task 1: light and fog, local only):**
  - **Street:** an overcast dusk. A dimmer, colder sky light and weaker daylight, plus a grey-brown fog (`fogDensity` 0.048) that swallows the far end, with the sky the same colour so the two blend.
  - **Gas lamps:** the lamp glass now glows by itself. Each street lamp has a soft halo (a flat glow picture that faces the camera) and casts a warm pool of light on the road and walls.
  - **Phone switch:** the lamp light can be turned off with `STREET_LAMP_LIGHTS` in `config.ts` if the street is slow on a phone. The glow stays.
  - **Rooms:** no fog, a warm light from above with dark floors and corners, warmer lamps with a shorter reach, and glowing lamp boxes and candles. The pub glasses catch the light too.
  - **Files:** `scene.ts` (lights, fog, and a new `setAtmosphere` for indoors and outdoors), `world.ts` (lamp halos and lights), `rooms.ts`, `main.ts`, `config.ts`.
  - **Checked on PC:** street and Red Lion screenshots, 60 FPS. Draw calls: street 55, Red Lion 38. No errors.
  - **Not checked:** phone FPS with the 3 lamp lights (task 6), and a full type check (it runs before upload).
- **2026-12-06 (0.5, task 2: simple textures, local only):**
  - **New file `src/textures.ts`.** It draws the patterns in code when the game starts: brick, cobbles (rounded setts), pavement flagstones, slate roof, plaster with damp stains, floorboards, wood grain, the pub's vertical panelling, and striped wallpaper.
  - **Colours:** each pattern is light grey and takes its colour from the material, so the two bricks keep their colours while sharing one picture.
  - **Real size:** patterns are laid out in metres when the street and rooms are merged (`worldUVs`), so a brick is the same size on every wall. A material gets a pattern with `use(material, texture, tileMetres)`.
  - **Removed:** the old cobble accent boxes on the road. The texture replaces them.
  - **Checked on PC:** screenshots of the street (facade, pavement, road) and the Red Lion (floorboards, panelling). 60 FPS, Red Lion still 38 draw calls, no errors. Textures add no draw calls.
  - **Not checked:** phone. Older iPhones (before iOS 16) get square cobbles instead of rounded ones.
- **2026-12-06 (owner feedback: wooden doors, local only):** The doors used the brick material, so they looked like brick. There's a new `door` material: dark green paint over vertical boards. It's used for the street doors and as the default for room doors. The lodging house's own wooden doors are unchanged.
- **2026-12-06 (0.5, task 3: people with faces and clothes, local only):**
  - **Faces:** a picture wrapped round the head with eyes, brows, and a mouth or moustache, in three kinds: `man`, `moustache` and `woman` (`faceMaterial` in `people.ts`). It costs no extra draw calls.
    - **Moustaches:** resident, barman, costermonger, constable.
    - **Women's faces:** Mrs. Pell, the woman at the bar, Nell.
    - **The traveller** has a face too.
  - **Clothes:** every person now has a coat or skirt that flares below the waist, arms (also for the shawled women and the resident, who had none) and hands.
  - **Merged parts:** the two arms are one mesh, and the two hands are one mesh.
  - **Hair** sits higher so the brows show. Hats and hair use plain dark felt, not the wood-grained "dark timber".
  - **Idle sway:** people standing still now sway slowly from foot to foot.
  - **Checked on PC:** close-ups of Nell and the costermonger. Draw calls looking down the street rose from 55 to 65 (the budget is 70). 60 FPS, no errors.
  - **Not checked:** phone.
- **2026-12-06 (owner decision: art stays made in code):** The owner asked whether the look could get close to a reference picture of a stylised low-poly tavern. I suggested free model kits. The owner turned that down: every new chapter would need another search, and the look wouldn't stay consistent. **Decision: everything stays built in code, in one consistent style.** Refine shapes, materials and lighting.
- **2026-12-06 (0.5, task 3 redone: people rebuilt, local only):** The owner found the capsule bodies and ball heads far too basic.
  - **New file `src/figure.ts`.** It builds a stylised human from many small shapes:
    - shoes; legs in trousers; a smooth turned torso with shoulders, chest, waist and hips;
    - two-part bent arms with cuffs and hands;
    - a neck and high collar; lapels and a shirt front (men) or a bodice panel (women); buttons;
    - long coat tails, or a dress to the ground.
  - **Extras by character:** shawl, apron, scarf, and a tray of matchboxes.
  - **Head:** a skull and jaw (an egg shape), ears, real eyes (whites and pupils), brows, a nose and a mouth. Optional moustache or beard. Hair is short, in a bun, or bald.
  - **Hats:** top hat with band, bowler, flat cap with peak, and the constable's helmet with badge.
  - **Cost:** every shape is painted with colours, and they're joined into 2 meshes per person (body and head, so the head still turns), all sharing one material. Despite the detail, the street went **from 65 to 34 draw calls**. About 68,000 triangles in view.
  - **Who looks like what:**
    - resident: bowler and long coat;
    - Pike: waistcoat and shirt sleeves;
    - Mrs. Pell: dress, apron and bun;
    - Hale: overcoat;
    - barman: ginger moustache and apron;
    - docker: cap;
    - woman at the bar: green shawl;
    - costermonger: stout, with a cap;
    - constable: tunic with brass buttons and helmet;
    - Nell: shawl and matchbox tray;
    - sailor: pea coat and grey beard;
    - **the traveller:** long dark coat, top hat and gold scarf (built the same way).
  - The face pictures from the first try of task 3 are removed.
  - **Checked on PC:** close-ups of the costermonger and Nell, the street from behind the traveller, and the draw calls. 60 FPS, no errors.
  - **Not checked:** phone, and the rooms' people (they use the same code).
- **2026-12-06 (0.5, task 3, third pass: skeleton, walking and faces, local only):** The owner wanted moving legs and more realistic faces.
  - **Skeleton:** every person now has 11 bones: hips, spine, head, upper arms, forearms, thighs and shins. Every shape is fastened to one of them. The whole person is **one mesh and one draw call**, and the graphics card does the bending.
  - **Walking:**
    - legs stride in opposite directions, and each knee bends as that leg swings forward;
    - arms swing against the legs, with elbows a little bent;
    - the hips rise with each step and twist slightly;
    - the traveller leans forward and takes longer strides when running.
  - **Who walks:** the traveller (`createPlayerAnimator(rig)`) and the constable on his beat (`createPatrol` now drives the stride).
  - **Standing still:** breathing, swaying, and head turns, now done through the bones.
  - **Faces:** eyes with an iris, a pupil and an upper eyelid; a nose with a bridge, tip and nostrils; upper and lower lips; a chin; a narrower skull and jaw; ears; brows. The skin is shaded per point, with rosy cheeks, darker eye sockets and shade under the jaw. Men have sideburns, and women have fuller hair at the sides. The traveller has blue-grey eyes.
  - **Legs:** they're now thigh, knee and shin, with a rounded shoe toe. Hands have thumbs, and the men wear a tie knot.
  - **Checked on PC:** a front close-up of the costermonger's face. The constable's stride was checked from the side, frozen mid-step, and bone directions were measured: forward leg with the knee bent back, opposite arm back, elbow bent forward. Street draw calls dropped from 34 to 28. 60 FPS, no errors.
  - **Not checked:** the traveller's walk on screen (the simulated key press didn't move them; it uses the same bones), and phone speed with skinned people.
- **2026-12-06 (0.5, task 3, fourth pass: grounding and blinking, local only):** The owner asked to refine more.
  - **Body and clothes:** sloped shoulders; shoulder, elbow, knee and calf shapes; seat and hips; long coat tails, short jacket hems or a skirt that move with the hips; pocket flaps; collar and lapels.
  - **Shading:** each person gets darker towards the feet, like light that doesn't reach the ground. A soft round shadow sits on the ground under every person and the traveller, and it stays put while the body bobs.
  - **Blinking:** two eyelid bones (13 bones in all). Everyone blinks now and then on their own rhythm (`blinkAt`).
  - **Pavement:** the street people now stand on the pavement (15 cm up) instead of sinking into it.
  - **Checked on PC:** Nell's eyes frozen shut (the lids cover the eyes properly), Nell and the costermonger on the pavement, and **the traveller's walk seen on screen** (frozen mid-stride from the side: legs apart, front knee bent, arms swinging). 32 draw calls looking down the street. No errors.
  - **Not checked:** phone speed.
- **2026-12-06 (0.5, task 3, fifth pass: sculpted faces, local only):** The owner asked to refine more, especially the faces.
  - **One smooth head:** the head is no longer a pile of balls. It's one surface shaped in code (`sculptHead` / `headPoint` in figure.ts): brow ridge, eye sockets, cheekbones, full cheeks, a nose with a ridge, tip and nostril wings, the mouth area, a chin, temples and a squarer jaw. Women get a softer jaw and chin. The points are packed closer together around the face, where detail matters.
  - **Painted skin:** rosy cheeks and nose tip, lip colour, nostrils, shadows in the eye sockets, beside and under the nose, under the lower lip and under the jaw. Shaved men have a faint stubble shadow.
  - **Eyes:** smaller, round eyeballs sunk into the sockets, so the skin shapes the eye opening. Bigger irises, a glint, an upper lid that blinks and a lower lid. The eyelids now turn on each face's own eye position.
  - **Brows, lips, moustache:** one tapered, arched stroke per brow, lying on the skin. Two lip rolls (fuller in the middle). The moustache is set onto the skin. All of these are placed by measuring where the skin is.
  - **Hair** fits closer to the skull and reaches down to the nape. Women's side hair is smaller. The neck is a little thicker.
  - **Checked on PC:** close-ups of the costermonger (front), Nell (front, three-quarter and other side) and the traveller. 60 FPS, no errors.
  - **Cost:** about 24,000 points per person (the head is about 5,000 of them). Still one draw call per person. **Phone speed not measured yet**: if the iPhone slows down, the head detail can be turned down.
- **2026-12-06 (0.5, task 3, sixth pass: hair, moustaches, age, local only):** The owner asked to refine more.
  - **Hair** is now a layer shaped over the skull (`sculptHair`). Its edge follows a real hairline (`HAIRLINE_MAN` / `HAIRLINE_WOMAN`). Men have sideburns in front of the ears and short hair at the nape. Women's hair is brought over the tops of the ears, with a middle parting and a pinned bun. The edge thins out so the skin shows through, the hair is combed back in fine streaks, and there's a soft sheen on top.
  - **Moustaches:** two tapered sweeps that turn down at the ends, lying on the skin (they were two blobs).
  - **Eyes:** the whites are shaded, greyer and a little pink towards the corners, instead of flat white.
  - **Age:** a new `old` option paints forehead creases, folds from the nose to the mouth, crow's feet and bags under the eyes. It's used for the resident, Mrs. Pell and the old sailor.
  - **Checked on PC:** close-ups of Nell (hairline, parting) and the resident (grey hair, sideburns, moustache, age lines). 60 FPS, no errors, about 23,000 points per person.
  - **Not checked:** phone speed.
- **2026-12-06 (uploaded):** 0.5 tasks 1 to 3 (light and fog, textures, rebuilt people and faces) uploaded to GitHub at the owner's request: `src/scene.ts`, `src/world.ts`, `src/rooms.ts`, `src/main.ts`, `src/config.ts`, `src/textures.ts` (new), `src/figure.ts` (new), `src/people.ts`, `src/player.ts` and this file. Next: the owner tries it on the iPhone (looks and speed).
- **2026-12-06 (0.5, task 3, seventh pass: natural eyes and refined hats, local only):** The owner found the eyes creepy and wanted more refined hats.
  - **Eyes:** the iris and pupil are now painted onto the round eyeball, so they curve with the eye like real ones (before, they were flat discs stuck on the front). The iris has a darker rim and fine rays. The white is warmer and softer. The upper lid sits a little lower (a relaxed look) and has a dark lash line along its edge, with a softer line on the lower lid. The eyes sit slightly deeper, the sockets are less dark, and the glint is smaller.
  - **Hats:** all rebuilt as turned shapes that fit the head (oval, longer front to back), with brims that roll up at the sides:
    - **top hat:** a slightly waisted crown that flares at the top, a band with a bow, and a soft silk sheen;
    - **bowler:** a round dome with a narrow rolled brim, a band and a felt sheen;
    - **cloth cap:** a soft crown pulled forward over a short peak, with a button on top and a tweed pattern. The costermonger's cap is brown tweed;
    - **constable's helmet:** a tall dome with a band, a rim that dips at front and back, a top knob, and an eight-pointed star badge with a crown.
  - **Checked on PC:** close-ups of Nell's eyes, the resident's bowler, the constable's helmet and badge, the traveller's top hat and the costermonger's cap. No errors.
  - **Not checked:** phone speed.
- **2026-12-06 (uploaded):** the seventh pass (natural eyes, refined hats) uploaded at the owner's request: `src/figure.ts`, `src/people.ts` and this file. Next: the owner tries it on the iPhone (looks and speed).
- **2026-12-06 (0.5, task 3, eighth pass: legs and shoes, local only):** The owner said the legs and shoes looked like bricks.
  - **Shoes:** each shoe is now one sculpted shape (`sculptShoe`): a flat sole, a rounded toe, low at the toe and rising to the ankle, widest at the ball of the foot. It has a darker sole edge, a heel and a polished shine on the toe cap. Before, it was a box with a ball on the front.
  - **Trousers:** smooth tapered tubes, full at the top of the thigh and narrowing to the knee. The calf fills the back of the leg, and the hem sits over the shoe. They have a pressed crease down the front, softer shade at the sides, and folds where they break over the shoe. The knee is a smoother joint, so bent legs stay round.
  - **Checked on PC:** the resident's legs and shoes (standing, and close up from the side), and the costermonger's legs posed mid-stride (bent knee). No errors.
  - **Not checked:** phone speed.
- **2026-12-06 (owner decision):** the iPhone check of the new people is counted as passed for now ("let's consider it's ok"). Task 3 is closed. Moving on to task 4 (sound).
- **2026-12-06 (0.5, task 4, sound, first part, local only):** two new sounds, still made in code (no sound files):
  - **Footsteps:** the traveller's steps land with the feet (the same stride as the legs). Outdoors you hear a sharp heel click on the cobbles followed by the sole. Indoors, a hollow knock on wooden boards. Running is a little louder, and every step varies slightly.
  - **The Red Lion:** a murmur of voices from three "talkers" (a lower, a middle and a higher voice) that rise and fall like syllables, with pauses, plus two glasses clinking every few seconds. The street murmur is quieter in there.
  - **Checked on PC (by measuring, not by ear):** walking on the street makes steps; in the Red Lion the voices change all the time and the glasses clinked twice in 12 seconds. No errors.
  - **Still to do for task 4:** the owner listens (best on the phone) and says what to change: volumes, the murmur, the cart, the doors, and the new sounds.
- **2026-12-06 (owner decision):** the sounds are OK as they are ("they are ok, move on"). Task 4 is closed.
- **2026-12-06 (0.5, task 5, a clearer first objective, local only):**
  - **The objective** now says what you're looking for and counts: "Ask the locals about the stranger asking after the disappeared (0 of 2)". Talking to **any 2** of the five street people moves it on: the resident, the fruit seller, the old sailor, the constable, or Nell. Going straight to the Gazette also moves it on, so nobody gets stuck.
  - **Every street person now points to the Gazette**, each with a different detail, so whichever two you pick you learn where to go:
    - the fruit seller: the man wears a shabby brown overcoat and keeps going to the Gazette (new clue);
    - the old sailor: he walks like a policeman and spends his evenings at the newspaper office (new clue);
    - the constable: an old man keeps pestering the Gazette about missing persons (new clue);
    - Nell: in her first chat, a man asks everyone about the missing and goes in and out of the Gazette (no clue; her real clue still comes later, once you know Ada's name).
  - **How:** `story.ts` (`STREET_LOCALS`, a counting objective, the new lines). A new option in `interactions.ts`, `notReadyRecords`, lets a "not yet" chat like Nell's first one count as having talked.
  - **Checked on PC:** with NEW GAME, the objective showed "0 of 2", then "1 of 2" after the fruit seller, then "Look around the newspaper office." after Nell. No errors. (The local test page's earlier progress was put back afterwards.)
- **2026-12-06 (0.5, task 6, test pass):** PC checks passed (honest path from a new game, the new objective, 60 FPS everywhere, street about 30 draw calls). The labels now say Prototype 0.5. The evaluation and the recommended next step are in section 12.
- **2026-12-06 (owner decision):** "More polish first". Prototype 0.6 planned (section 13).
- **2026-12-06 (0.6, task 1, eyes that move, local only):**
  - **Each eye has its own bone**, so the eyeball (iris, pupil and glint) turns inside the lids.
  - **When idle**, people's eyes glance about in small, quick jumps and then hold, a little ahead of where the head turns next.
  - **When you're close (under 3 m)**, they look you in the eye, with tiny movements around it. They allow for their own height and yours, so a tall man looks slightly down at you. Their eyes move to you first, then the body turns after, as people really do.
  - **How:** `figure.ts` (eye bones, `createGaze`, `eyeYaw`/`eyePitch` in the pose), `people.ts` (each person has a gaze and works out where your eyes are), `main.ts` (passes your eye position).
  - **Checked on PC (by measuring):** with the barman, the eyes jumped about and held while far, and settled on the player when near, leading the body by about half a second. No errors. Not yet seen in a close-up on the phone.
- **2026-12-06 (0.6, task 2, talking mouths, local only):**
  - **A jaw that opens:** the chin, the skin below the mouth and the lower lip go with a new jaw bone. The skin between is shared between the head and the jaw, so it stretches instead of tearing. A beard goes with the jaw too.
  - **The inside of the mouth:** a thin dark shape behind the lips, with a hint of teeth along the top. It's hidden when the mouth is shut, so the shut face looks the same as before. As the jaw drops, it stretches down to match.
  - **Speech rhythm:** while a person's line is in the dialogue box, their mouth opens and closes about five times a second. Some syllables are bigger than others, with a short pause between words now and then. The length of the speech follows the length of the line (about 14 letters a second, at most 7 seconds), then the mouth closes, even if the box is still open. Only the person you're talking to moves their mouth.
  - **How:** `figure.ts` (jaw and mouth bones, skin shared between two bones, `talkAt`, `talk` in the pose), `interactions.ts` (who is speaking and since when), `people.ts` and `main.ts` (pass it on).
  - **Checked on PC:** a close-up of the barman shut, half open and wide open; a real conversation with him: the mouth moved through his 65-letter line (about 4.6 s, with a pause mid-line) and stayed shut afterwards with the box still open. No errors.
- **2026-12-06 (0.6, task 3, hands, local only):**
  - **Hands instead of mittens:** a flat, squarish palm facing the body, four fingers gently curled towards it (the little finger the most, the middle finger the longest), with a darker crease at each finger joint, and a thumb lying forward against the palm. Women's hands are a little smaller.
  - **No extra bones:** the hands are fixed to the forearm in a relaxed pose, so they cost very little when the game is running.
  - **Points:** about 340 more per hand (about 680 per person, roughly 2% more). The docker now has about 29,900 points, the barman 28,400 and the woman gossiping in the Red Lion 26,700.
  - **How:** `figure.ts` (a new `hand()` recipe: palm, `finger()` tubes curled at three joints, thumb).
  - **Checked on PC:** close-ups of the docker's hand from the side and at three-quarters. The first try had fingers that were too long and straight, a palm shaped like an egg, and a thumb sticking out; all three fixed. No errors.
- **2026-12-06 (0.6, task 4, coats that move, local only):**
  - **Long coats, dresses and jacket hems swing with the legs** instead of staying rigid. Each side of the cloth follows its own leg, more towards the hem and not at all down the middle, so the cloth parts and folds between the legs. The hem follows only part of the way (half for a dress, 60% for a long coat, 30% for a short jacket hem), so it trails a little behind the leg.
  - **A walking leg now pushes the front of a long coat or dress forward**, instead of poking through it.
  - **How:** `figure.ts` (`swingWithLegs`: the cloth's points are shared between the hips and a leg, using the same two-bone sharing as the jaw; a little more detail round the hems).
  - **Checked on PC:** the constable (long coat) frozen mid-stride while walking his beat, from the side and at three-quarters; the woman in the Red Lion (dress) and the docker (jacket) from the side. The cloth swings, nothing tears or pokes through. No errors.
- **2026-12-06 (0.6, task 5, test pass):** PC checks passed (honest path from a new game, 60 FPS everywhere, no new draw calls). The labels now say Prototype 0.6. The phone FPS figure needs an upload first. The evaluation is in section 14.
- **2026-12-06 (upload, at the owner's request):** Prototype 0.6 uploaded to GitHub: `src/figure.ts`, `src/sound.ts`, `src/main.ts`, `src/story.ts`, `src/interactions.ts`, `src/people.ts`, then this file and `index.html`. The online build (with its type check) passed. This also brings online the 0.5 work not uploaded before: the new legs and shoes, footsteps and pub sounds, and the clearer first objective. Next: the owner reads the phone FPS (section 14).
- **2026-12-06 (owner decision):** "all good, move on": the phone check of 0.6 passed (no FPS number given), and 0.6 is closed. Prototype 0.7, "Where the river men go" (chapter two), planned in section 15.
- **2026-12-06 (0.7, task 1, the way down, local only):**
  - **The gate:** the barricade at the bottom of the street (towards the river) now has a gate between two posts, under a painted sign "RIVER STAIRS · CUTTER'S WHARF". On a new game it's chained shut: "You've no reason to go down to the river. Not yet." Once you know about Ada (from Hale, or from his letter) it stands open and takes you down.
  - **The chapter-one ending card** now points there: "Everything points to the river: the gate to the river stairs, at the bottom of the street, is open now."
  - **A first Cutter's Wharf** to arrive at: wet cobbles, a stone kerb along the quay edge, the river wall and black water below, four iron bollards, two gas lamps with real light, fog, and the stairs climbing back up through an arch in the river wall. Task 2 fills it in (barges, crane, crates, warehouse, river sounds).
  - **How:** `world.ts` (the gate, its posts and board, the sign as an extra row of the shop-sign picture), new `wharf.ts`, `story.ts` (the `river-gate` and `wharf-stairs` interactions, ending card text), `main.ts` (the wharf area, the trips down and up, the gate opens with the story).
  - **Checked on PC:** with NEW GAME the gate is shut and says so; after the honest path to Hale it opens, the trip down works and the game saves as "wharf"; the stairs bring you back to the street by the gate. Walking towards the water stops you at the quay edge. The wharf runs at 60 FPS with 10 draw calls. No errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-06 (0.7, task 2, Cutter's Wharf, local only):**
  - **At the back of the quay:**
    - **The Lantern & Oar's front:** three storeys of brick, warm lit windows, a door with a lantern beside it, and its painted name. The door does nothing yet; that's task 3.
    - **The river stairs** climbing into a dark arch, with handrails.
    - **The warehouse of "J. Cutter & Sons · Wharfingers":** tall, with loading doors on three floors and a hoist beam with a rope and hook.
  - **On the quay:** a wooden jib crane at the edge with its arm out over the water, stacked crates, barrels outside the pub (one used as a table), coils of rope, the iron bollards and the two gas lamps.
  - **On the water:** two moored barges tied to the bollards with sagging ropes. They have tarred hulls with a red band, deck boards and rails. One carries a cargo under a lashed tarpaulin. The other has a little cabin at the stern, with a door, a window, a stovepipe and a lantern: Ada's hiding place for task 6.
  - **The river:** black water with slow drifting ripples. Under the lamps and the pub's windows, broken streaks of light wobble and flicker as if the water were moving.
  - **River sounds:** water lapping in small waves with the odd slap against the stone, mooring ropes creaking now and then, and a ship's bell far down the river every half minute or so. The town's murmur is quieter down here.
  - **How:** `wharf.ts` (rebuilt; everything that doesn't move is merged by material, and the ripples and light streaks are pictures drawn in code that move every frame), `sound.ts` (the river sounds), `main.ts` (passes the river to the sound and moves the water).
  - **Checked on PC:**
    - Overviews of the buildings and the barges. The first try had near-invisible hulls and a flickering deck; both fixed.
    - Walked the whole quay: you stop at the water's edge, and the barrels and crates block you.
    - 60 FPS with 20–23 draw calls (target: under 35).
    - Sound, counted rather than listened to: in 14 seconds, 7 waves, 3 slaps, 2 creaks and a two-stroke bell.
    - No errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-06 (0.7, task 3, The Lantern & Oar, local only):**
  - **The pub's door on the wharf now opens** into one low room, 8 m × 6 m: dark beams across the ceiling, a brick fireplace with glowing coals, a mantel with a clock and a model boat, a short bar in the corner with bottles, tankards and a cask, two tables with stools, a high-backed settle, two hooped barrels by the door, a fishing net with cork floats, two crossed oars and a red lifebuoy on the walls, and two hanging lamps.
  - **Three new people:** Mrs. Rook, the stout landlady, behind her bar (dark green dress, apron); an old lighterman with a white beard in the corner by the fire; a young ginger waterman by the door. For now they only set the scene (Mrs. Rook sizes you up; the old man knows every barge by its sound; the waterman waits for the tide). Their real lines and clues come with task 4.
  - **The Red Lion's pub murmur** plays in here too. Leaving puts you back on the wharf just outside the door, facing the river.
  - **How:** `interior.ts` (the room recipe), `people.ts` (the three people), `story.ts` (the doors and the three conversations), `main.ts` (the room, its people, the trips in and out, the pub murmur).
  - **Checked on PC:** went in from the wharf and out again; all three can be talked to; a reload inside the pub starts you there. Two overviews of the room (the "barrels" by the door came out square and were changed to round ones; the game loaded fine afterwards, but I didn't take another picture of them). 60 FPS inside with 15 draw calls; 60 FPS back on the wharf. No errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-06 (0.7, task 4, the trail, local only):**
  - **The trail to Ada:** Mrs. Rook (the landlady) → old Josiah Marr (the lighterman by the fire, who won't talk until you've had a word with her) → Pip, a mudlark boy at the west end of the quay → the Mary Ellen, the barge with the cabin. Each step writes a clue in the journal and moves the objective on. The last objective ("Find Ada in the cabin of the Mary Ellen…") waits for task 6.
  - **What chapter one changes:**
    - **Someone vouches for you** if Hale trusted you (you shared the editor's note) or, on the lie path, if you owned up to Mrs. Pell (she and Mrs. Rook were girls together). Then Mrs. Rook tells you about the soaked girl she fed four nights ago, mentions Hale ("he might come down tonight" on the honest path; "in here last night, white as a sheet" on the lie path), and old Marr tells you about the Mary Ellen's stove lit at night.
    - **Nobody vouches for you** otherwise. Mrs. Rook shuts like a door, you have to buy Marr a rum, and he only gives you Pip's name.
    - **Nell's message** ("keeping her place by the lamp") makes Pip trust you at once. Without it he takes a penny, tells you where Ada is, but warns that she won't open to anyone without a word from her friend Nell. The objective then sends you back up to the street to talk to Nell.
  - **The watcher:** a clean gentleman in a dove-grey coat and bowler stands under the east lamp, watching the barges. He's looking for his "niece", he already knows who you are ("the reporter from The Star" if you lied to Pike, "Mr. Pike speaks very well of you" if not), and his signet ring bears THE LEGACY's mark. Talking to him is optional, and it changes the last objective's warning.
  - **Fixed:** in task 3, Mrs. Rook's and Marr's "talk again" lines were written the wrong way and caused an error the second time you spoke to them. Both are rewritten.
  - **How:** `story.ts` (the trail, its clues and five new objectives), `people.ts` (Pip and the watcher), `wharf.ts` (where they stand), `main.ts` (puts them on the wharf).
  - **Checked on PC:** the trail was played by a script on four chapter-one endings (honest + shared + Nell; honest + kept; lie + owned up + Nell; lie + said nothing). Each got its own lines and reached the Mary Ellen objective, with the two paths without Nell going back up to her. Talking again to everyone works, with no errors. Close looks at Pip and the watcher. The typing check runs only in the online build, at the next upload. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.7, task 5, Hale at the river, local only):**
  - **Honest path:** Hale stands in the shadow by the river stairs, watching the quay. He tells you the gentleman under the lamp is the man he saw in 1871, over a body in Flower and Dean Street, not a day older, and that he's waiting for someone to lead him to Ada.
    - **If he already trusted you** (you shared the editor's note), he offers help at once: a lighter goes down to Gravesend on the morning tide, and his sister keeps a lodging there.
    - **If he didn't,** he asks one last time what you know. **Tell him everything** and he makes the same offer, or **keep your own counsel** and you each go your own way.
  - **Lie path:** Hale is hiding behind the crates by the warehouse with a boathook. Pip mentions "an old cove hiding behind the crates" if you haven't found him yet. If you owned up to Mrs. Pell, you can say she sent you, and he softens a little.
    - **Own up** and give back the half-burnt letter from his grate: he gives you a second chance and makes the Gravesend offer.
    - **Stick to your story** about The Star: he pushes past you, goes up the river stairs and is gone for good, even after a reload.
  - **The journal** records the clue and, where there was a choice, the decision. The game also keeps track of whether Hale is now on your side, for Ada's choice in task 6 (only an ally can take her to Gravesend).
  - **How:** `story.ts` (Hale's river scene, Pip's extra line, the "is Hale on your side" check), `wharf.ts` (his two spots), `main.ts` (a second Hale on the wharf, placed by path, gone if you lied to him there).
  - **Checked on PC,** one scripted run each: honest + shared (helps at once), honest + kept → tell him everything (the decision and the "talk again" line), lie + said nothing → keep lying (he vanishes and stays gone after a reload), lie + owned up → own up (Pip's hint, the Mrs. Pell line, second chance). Pictures of both of his spots. No new errors. Not run: honest + kept → keep your own counsel. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.7, task 6, Ada and the choice, local only):**
  - **Knocking on the Mary Ellen:** once Pip has told you where Ada is, you can knock on the cabin door from the quay edge.
    - **Without Nell's word** a voice tells you to go away ("Nobody comes here without a word from a friend").
    - **With it**, the bolt slides and Ada slips out onto the deck: fifteen, thin, dark hair hacked short, a gutting blade in her hand. She's only on deck while you talk to her, appearing when the door opens.
  - **Her story:** she does cleaning of an evening at a big house on Commercial Street. In a room marked with the circle and line she saw six men at a table, with the gentleman from the quay at its head. Their book held the names of girls who went missing, beside dates, "and some of the dates haven't happened yet". That goes in the journal as a clue.
  - **The choice:** **take her to Nell** (among friends, near the match works), **trust Hale** to take her to Gravesend (only offered if Hale is on your side after task 5), or **take her to the police** (the constable walks her to Leman Street). Each answer has its own short ending scene and journal decision. If you trust Hale, he leaves the wharf with her.
  - **END OF CHAPTER TWO:** a new ending card, worded for each choice ("…Chapter three will follow on from your choice."). The objective then reads "To be continued in chapter three", plus where Ada is, and stays that way after a reload.
  - **Moved:** the watcher now stands under the west lamp, so he isn't right next to Ada's barge. Hale (honest path) now looks towards him.
  - **How:** `story.ts` (Ada's scene, the choice, the chapter-two card text, the last objective), `people.ts` (Ada), `wharf.ts` (her spot, the knocking spot, the watcher's new spot), `interactions.ts` (lets the game know which conversation and page is open), `main.ts` (Ada steps out on deck, the second chapter card).
  - **Checked on PC,** one scripted run per choice:
    - **Nell** (honest path, Hale on your side, so three options): the right card, decision and clue. After a reload, the objective says Ada is with Nell and the card doesn't come back.
    - **Hale:** Ada stays hidden during the two knocking lines and steps out when the door opens. Hale leaves with her, and the right card and decision appear.
    - **Police** (lie path, Hale gone, so only two options): knocking without Nell's word is refused and Ada stays inside. After fetching Nell's word, the police option gives the right card and decision.
    - 60 FPS on the wharf with 21 draw calls. No new errors.
    - Reload checked only for the Nell choice. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.7, task 7, test pass, local only):** both chapter-one paths played from NEW GAME to the end of chapter two; speed measured in all seven places; labels changed to 0.7 (`index.html`). **Fixed** an older bug: on routes that skip the brass plaque and the editor's note, the objective stayed stuck on "Look around the newspaper office." Talking to the clerk now moves it on (`story.ts`). Results and evaluation in section 16.
- **2026-12-07 (0.8, task 1, the watcher watches, local only):**
  - **He walks the quay now:** slowly between the west lamp and the middle of the quay (behind the crates), stopping at each end for a few seconds to look at a barge. Walking east, or standing at the east end, he can see the Mary Ellen. Walking back west, or at the west end, his back is to her: a window of about 14 seconds in every 26.
  - **When you knock with Nell's word,** the game checks whether he can see the barge.
    - **If he can,** Ada sees him staring ("He's seen me. Oh God, he's seen me").
    - **If he can't,** there's a line saying why: his back is turned, Hale is keeping him busy, or Pip's racket has him looking away.
    - **Either way,** the journal gets a decision ("THE LEGACY's man saw you go to Ada's barge." or how you avoided him), and the END OF CHAPTER TWO card adds "…saw you at the Mary Ellen. He knows who Ada trusted." or "…never saw you go to her." It's saved for chapter three.
  - **Two ways to keep him busy, once Pip has told you where Ada is:**
    - **Hale**, if he's on your side, offers to ask the man for a light and talk about the weather. He walks over (round the crates if he was hiding), and the two stand talking at the west end for good, the watcher's back to the barges.
    - **Pip**, for tuppence, makes a racket with the pub's barrels. The watcher stares at him for about 30 seconds, with a note on screen: "Go now."
  - **The last objective** now says how: "Knock when the gentleman with the ring isn't looking, or get someone to keep him busy."
  - **How:** new `watcher.ts` (his walk, what he can see, the two distractions), `story.ts` (Hale's and Pip's offers, Ada's lines, the card and journal text), `wharf.ts` (his beat), `main.ts` (runs it all, Hale walking over, records "seen" when Ada's scene ends).
  - **Checked on PC**, all from the same save ready to knock:
    - His walk, sampled every second for 30 seconds: he can see the barge on the way east and at the east end, and not otherwise.
    - Knocking while he's looking gives "seen", with the right lines, decision and card. It survives a reload.
    - Knocking behind his back gives "not seen" (police ending). Afterwards I changed one line, "strolling away", to "has his back to the barges", because he may be standing still; that change wasn't re-run.
    - Hale walks over, the two face each other (checked by numbers and a picture), and the knock gives "Hale kept him talking".
    - Pip: knocking while the watcher was looking, right after Pip's racket, gives "Pip's racket…" with the on-screen note.
    - No new errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.8, task 2, after Ada, local only):**
  - **Talking to people again after the END OF CHAPTER TWO card now gives new lines that depend on where Ada went.**
    - **Nell:** Ada stands beside Nell at her lamp in the street, with a match tray and Nell's shawl, and has her own lines. Nell says she's safe.
    - **Hale:** Hale leaves the wharf with her. The watcher goes back to walking his rounds (before, he'd have stood talking to nobody). Pip: "She never said goodbye."
    - **Police:** the constable says her statement is with the inspector. If the watcher saw you, he adds that a gentleman with a gold ring came asking for a copy "within the hour".
    - **Everyone else:**
      - Mrs. Rook, Marr, Pip, Nell, Hale (if he's still there) and the watcher all have new lines.
      - The watcher thanks you if he saw you, and if he didn't: "Perhaps she drowned."
  - **The Mary Ellen's cabin can be looked into:** a cold stove and a folded blanket, or, if the watcher saw you, a slashed blanket and a kicked-over stove.
  - **How:** `story.ts` (one table of after-Ada lines, two new things to talk to/look at), `main.ts` (Ada at the lamp, Hale gone frees the watcher), `watcher.ts` (Hale's distraction can end).
  - **Checked on PC:**
    - **Hale:** played for real, from the save ready to knock, with Hale distracting the watcher. The cabin, Pip and watcher lines are right, and the watcher walks his rounds again.
    - **Nell, seen:** set directly in the save. Ada stands by Nell at the lamp (checked with a picture), and both lines include the "if he saw me" variant.
    - **Police, not seen:** set directly. The constable, Nell, Rook, Marr, Pip, Hale and watcher lines are right, and Ada isn't in the street.
    - No new errors. Rook's "seen" line wasn't seen in play. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.8, task 3, easy to find on foot, local only):**
  - **How it was checked:** a small "walking robot" on the test page holds the forward key and steers towards a point, so the character bumps into things exactly as you would. Each spot counts as found when the E / INTERACT prompt for it appears.
  - **Found on foot:**
    - **On the wharf, starting from the foot of the stairs:** Hale by the stairs (honest path), Pip, the Lantern & Oar door, the knocking spot on the Mary Ellen, and back to the stairs.
    - **Hale behind the crates (lie path):** walking straight at him runs into the crates. Going round by the warehouse wall, past the stairs, reaches him easily. From the foot of the stairs his marker shows clearly above the crates (checked with a picture).
    - **Inside the Lantern & Oar:** Mrs. Rook (across the bar), Marr, the waterman and the door out.
    - **In the street, after the Nell ending:** Ada and Nell side by side at the lamp. Stepping a little up or down the pavement picks which one you talk to.
  - **Nothing needed changing in the game.** The only change is in the test tools: the test page can now reach the wharf and the Lantern & Oar (`tools/make-test-page.ps1`).
  - (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.8, task 4, test pass, local only):** speed measured (street, wharf, Lantern & Oar: 60 FPS); labels changed to 0.8 (`index.html`). At the owner's request, test passes no longer replay both paths from a new game. Results and evaluation in section 18.
- **2026-12-07 (0.8 uploaded):** uploaded at the owner's request, in three commits through the GitHub website: the game code (`src/`: world, wharf (new), watcher (new), story, main, sound, interior, people, interactions), then `index.html` and this file, then `tools/make-test-page.ps1`. The play link rebuilds on its own; see section 18 for the online build result.
- **2026-12-07 (0.8 phone check):** the owner played 0.8 on the iPhone: "all good and tested". Prototype 0.8 is closed.
- **2026-12-07 (0.9 planned):** chapter three, "The book of names", planned and approved with the default answers (same night, the Observer shown, the 2048 page, ends the first mission). Section 19.
- **2026-12-07 (0.9, task 1, the way in, local only):**
  - **Chapter three starts after the END OF CHAPTER TWO card.** The card now ends: "But Ada told you where THE LEGACY meet: a house on Commercial Street, with their book of names. It won't stay there long."
  - **New objective:** "Find a way into the house on Commercial Street…", with a hint that depends on where Ada went.
  - **Three ways in:**
    - **Nell:** Ada, at the lamp, gives you her key to the servants' door and warns you about the creaking stair. Afterwards she has a short "go tonight" line.
    - **Hale:** Pip has a message Hale sent up the river with a lighterman: the house, the door, the key under the boot scraper, the stair. It ends with Ada's "sorry she never said goodbye".
    - **Police:** the constable takes you aside. The inspector buried Ada's statement ("orders from above"), so he gives you the address himself and will keep his beat at the corner. If the watcher saw you, he adds that a gentleman with a gold ring left the station with a copy.
    - **Either way,** there's a journal clue, and the objective moves on to "Get into the house… by the servants' door, through the passage at the top of the street." The door itself comes in task 2.
  - **How:** `story.ts` only (objectives, the card text, three new conversations: `ada-key`, `pip-message`, `constable-address`).
  - **Checked on PC:** one quick check per ending, set directly in the save (Nell + seen, Hale + not seen, police + seen). The right person gives the right lead, the "seen" lines appear where they should, the objective moves on, and talking again gives the short line. No errors. After the check I changed the constable's repeat line; that change wasn't re-run. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 2, the house downstairs, local only):**
  - **The passage gate:** the barricade at the top of the street now has a gate like the river one, under a painted sign "PASSAGE · TO COMMERCIAL STREET". It's chained until someone has told you the way in. Before that, a "not yet" line, which depends on whether you've met Ada. With the lead, the gate stands open. The first time through, three lines: the narrow passage, the tall dark house with one lit window at the top, and the servants' door (key, or unbolted on the police path).
  - **The servants' kitchen** (new room, 9 × 5.5 m, stone floor, dim):
    - A black iron range in a brick chimney breast, copper pans on a rail, a scrubbed table with benches, a dresser of plates, a stone sink with a pump and coats on hooks.
    - A door to the back stairs, which leads nowhere yet (task 3).
  - **Two things to examine:**
    - **The tray:** a decanter and seven glasses ("Six men at the table, Ada said. And him at the head of it. Seven."), and a card with the mark: "The usual room. Half past eleven. The book will be read." If the watcher saw you, the clock says twenty past and a floorboard creaks overhead. If not, ten past and silence.
    - **The bell board:** the last bell has no name, only the mark. Its wire runs to the top of the house.
  - **Objectives:** "Get into the house…" is completed by going through. The new last one: "Find the room at the top of the house, where THE LEGACY meet. The back stairs are by the bells."
  - **How:** `world.ts` (the top gate and its sign; the two gates now share one recipe), `interior.ts` (the kitchen), `main.ts` (wiring, the gate opening), `story.ts` (the door, the way out, the tray, the bells, objectives), `interactions.ts` ("not yet" lines can now depend on the story).
  - **Checked on PC, walking:** from a Nell-ending save the gate was chained. After Ada's key it stood open (checked with a picture), and going through gave the three lines and arrived in the kitchen. Walking in the kitchen: the tray, the bells and the door all show their prompt, and you come back out in front of the gate, facing down the street. Speed: 60 FPS, 15 draw calls. No errors. Afterwards the glasses were made pale (they looked like black blocks); not re-checked. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 3, the room at the top, local only):**
  - **The back stairs:** the kitchen's stairs door now goes up. The first time, three lines: the narrow black stairs; the ninth stair creaks (with Ada's key you step over it, because she warned you; otherwise it groans and you freeze); the door at the top with the mark painted on it, candlelight underneath. After that, straight up. A door at the top takes you back down to the kitchen.
  - **The room at the top** (new room, 8 × 6 m, oxblood panelling, floorboards, one dim lamp):
    - A long polished table on a rug, six chairs (three each side), and the high-backed chair at the head with brass finials. Seven blotters laid.
    - Behind the head, on the end wall, **the mark in brass**: the circle crossed by a small line.
    - Two candelabra with three candles each, a low fire on the south wall with a clock on the mantel, a sideboard, a locked cabinet, and the one lit window with heavy curtains.
    - **The book**, open on a stand at the foot of the table (reading it is task 4).
  - **One thing to examine:** the mark (three lines, and a journal clue describing the room and the book).
  - **Objectives:** "Find the room at the top…" is completed by going up. The new last one: "The book of names is on its stand at the foot of the table. Read it, before anyone comes."
  - **How:** `interior.ts` (the room), `main.ts` (wiring), `story.ts` (the stairs, the way down, the mark, objectives).
  - **Checked on PC, walking:** from a Nell-ending save in the kitchen, the stairs door gave its three lines (with Ada's creaking-stair line) and arrived in the room. Walked to the mark (its three lines read correctly), to the book stand and back to the door, then down to the kitchen. Picture checked: table, candles, chairs and the mark all show. **12–14 draw calls** (limit 35). No errors. **FPS not measured:** the Claude window was in the background, so the browser wasn't drawing by itself; the frames were stepped by hand. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 4, the book, local only):**
  - **Reading the book** at its stand gives up to ten pages: the red leather book with the mark; girls' names with dates and ticks (made-up names, real streets); the ticks stop at tonight, but the names go on to dates that haven't happened yet; then Ada's entry, in fresher ink than the rest.
  - **Ada's entry depends on where you sent her:**
    - **Nell:** the line is struck through, with a margin note: "Gone to ground among her own. Not worth the noise." They've let her go, for now.
    - **Hale:** her date is scratched out and rewritten: "Gravesend. April 1889." They know where Hale took her.
    - **Police:** no date, only, in pencil: "Leman Street. Our friend will advise." (The police station: orders from above.)
  - **Other lines that change:** if the watcher saw you, a newest line with the ink still wet describes you ("The stranger who asks after the missing. Watch. Do not touch. Not yet."). A note from Pike is tucked in: "a reporter from The Star" if you lied to him, "an honest face… harmless, I think" if you didn't.
  - **The last page:** only "1st January 2048" and the mark. "2048. The year you left. Nobody in 1888 should know it." A hint at Chronos, no more.
  - **Journal:** one clue summing up the book, with Ada's entry for your ending and the 2048 page. Reading again gives a two-line reminder.
  - **Objectives:** "Read it…" is completed by reading. The new last one: "You've read the book of names. Now decide what to do with it." (tasks 5 and 6).
  - **How:** `story.ts` (the book, Ada's three entries, objectives), `main.ts` (the stand's position).
  - **Checked on PC:** from a Nell-ending save in the room, the book read page by page in the game, with the struck-through entry and the honest Pike note. Reading it to the end recorded it in the save, with its clue. The Hale and police entries, the clue texts, and the "seen" and "lied to Pike" lines were checked by asking the game for the pages with those choices, not by playing them. No errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 5, who's waiting, local only):**
  - **If the watcher saw you at the barge:**
    - At the top of the stairs, a mild voice says "Come in. It isn't locked."
    - **The Observer** (the gentleman from the quay) is in the room. **He stands** at the head of the table, beside the high chair, facing the door. The plan said "sitting", but the people can't sit yet; that would need new poses.
    - He speaks first. Trying the book before talking to him gets "Manners, please… We haven't been introduced."
    - **His conversation** (seven pages): how you got in (Ada's key, Hale's message or the constable, depending on your ending); "I'm not going to hurt you… not to people like you. It upsets things."; where Ada is, for your ending (Nell's friends, Gravesend, or "friends at Leman Street"); "You weren't born yet, were you? Not for a long while."; a man like you in '71, and he hasn't changed; "Read the book… I'll remember what you choose. I remember everything." A journal clue, and short repeat lines.
    - After the book, a last page: he's watching you, patient and polite. Objective: "He is waiting for you to decide what to do with it."
  - **If he didn't see you:**
    - At the top of the stairs, candlelight and not a sound. The room is empty.
    - After the book, a last page: a door far below, and slow footsteps on the back stairs, coming up. The way back down is now shut ("Not that way. Not now."). Objective: "Footsteps on the back stairs! Decide what to do with the book, quickly."
    - There's no footstep sound yet, only the text.
  - **The mark** has a different repeat line when he's there.
  - **How:** `main.ts` (the Observer figure: the quay man's look, a second copy, shown only in the top room when you were seen), `story.ts` (his conversation, the stairs and book lines, the shut door, objectives).
  - **Checked on PC:**
    - **Seen (Nell ending):** the book refused first; then I walked round the north side of the table to him, his seven pages read with the Nell lines, and the book opened and ended on him watching. A picture shows him at the head of the table. 18 draw calls.
    - **Not seen (police ending):** no Observer; the book ended on the footsteps, and the door down then refused with its line.
    - No new errors.
    - Not checked: the two new objective lines (the test saves skip chapter two, so an earlier objective showed), and FPS (the browser was in the background).
    - (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 6, the book's fate and the mission's end, local only):**
  - **The last choice:** once you've read the book, the stand offers "DECIDE WHAT TO DO WITH THE BOOK", with three answers:
    1. **Take it:** proof, for Hale and the newspapers.
    2. **Tear out the names still to come**, and leave the rest.
    3. **Burn it** in the grate.
  - **What happens depends on whether you were seen:**
    - **Seen:** he answers each choice ("Proof… People will come for it." / "Mercy is very particular, isn't it?" / "We've had books before. We'll have books again."), then steps aside: "Goodnight."
    - **Not seen:** the footsteps reach the door. You blow out the candles, hide behind the door and slip past whoever comes in (for "burn", a man beating at the flames).
    - Either way you then go down the stairs to the kitchen. The way down, shut by the footsteps, opens again.
  - **The journal** records the decision and a clue. The save keeps the choice, and the stand gives a line for each choice when you go back.
  - **The MISSION COMPLETE card** has two parts:
    - A paragraph for your choice, ending "He watched you do it, and he will remember." if you were seen, or "You were down the stairs and away before anyone saw your face." if not.
    - A short list of your main decisions: Pike, Hale (from the river if you talked there, otherwise from chapter one), Ada, seen or not, the book. On the phone the list is smaller, and the card scrolls if it's too tall.
  - **The last objective:** "The Missing Witness is over. Walk Whitechapel as long as you like; your decisions are in the journal." The Observer's goodbye: "Goodnight. Mind the ninth stair."
  - **Not done:** the book still shows on its stand after you take or burn it (the room is drawn as one merged piece).
  - **How:** `story.ts` (the choice, the card texts, the decisions list, objectives), `main.ts` (the card, going down after the choice), `ui.ts`, `index.html`, `style.css` (the decisions list on the card).
  - **Checked on PC:**
    - **Not seen, police ending:**
      - **Burn:** the three answers were offered; burn gave its two lines, then the card showed the right paragraph and five decisions.
      - **Take:** gave its lines and its paragraph, put you in the kitchen, and saved the choice, the card having been shown, and the journal decision.
    - **Reload:** after reloading, the card didn't show again and the choice was kept.
    - **Not played:** the seen replies and "tear" were checked by asking the game for the texts.
    - **Not checked:** the card on the phone, and the final objective line (the test saves skip chapter two).
    - (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (0.9, task 7, test pass, local only):** labels changed to Prototype 0.9 (corner label and browser tab). Speed in the room at the top with the Observer: 60 FPS, 18 draw calls. The MISSION COMPLETE card was checked at iPhone-landscape size in Claude's browser. The test pass and evaluation are in section 20. Not uploaded yet.
- **2026-12-07 (0.9 uploaded):** the game code (`src/story.ts`, `world.ts`, `interior.ts`, `main.ts`, `interactions.ts`, `ui.ts`, `style.css`), `index.html` and this plan uploaded to GitHub through the website. Build #27 passed (#26 was cancelled because #27 replaced it). The play link loads Prototype 0.9 with no console errors.
- **2026-12-07 (0.9 phone check):** the owner played 0.9 on the iPhone: "looks good". Prototype 0.9 is closed.
- **2026-12-07 (1.0 planned):** the owner chose Chronos HQ in 2048 as the next step. Prototype 1.0 "Chronos" planned: the HQ hub, Shaw and Hayes, the briefing and the jump, the way home and the debrief, the first timeline wall. Section 21. Approved the same day with the default answers: new games start at HQ, a Chronos uniform at HQ, Shaw asks you to hide the 2048 page, the timeline with text and five bars, named Prototype 1.0. Nothing built yet.
- **2026-12-07 (1.0, task 1, Chronos HQ, local only):**
  - **The hub:** one big, cold, clean room (16 × 10 m, 4 m high), made with the same room recipe as the 1888 interiors. White panels, a dark polished floor, steel trim, light strips along the foot of the walls, three flat light panels in the ceiling. A new "cold" lighting mode gives it cool white light instead of the warm 1888 light.
  - **The jump chamber (west end):** a low steel platform with a glowing pad, and the ring standing across it (glowing inner ring, steel housing, two feet), cables to the wall, and an angled control desk with two screens.
  - **The atrium window (north wall):** a 7 m window over 2048 London at night: dark towers of different heights with lit windows (mostly cool, a few warm), one tall tower with a beacon, steel mullions, and a long steel bench facing the view. The skyline is drawn on the glass in code, which is cheap on the phone.
  - **The timeline wall (south wall):** a big dark screen in a steel frame, with one faint line across it. It stays blank until task 5.
  - **Dr. Shaw's desk (north-east):** white desk, screen, a glass tablet, a chair; a low steel partition.
  - **Professor Hayes's archive (south-east):** two walls of shelves with old books, a reading table with an open book, a magnifier and a green-shaded lamp (the one warm light in the room), a reading chair and a globe.
  - **A staff door** on the east wall, under the Chronos mark (a glowing ring with a notch: theirs, not THE LEGACY's). It does nothing yet.
  - Nobody is there yet (task 2), and there's no way in from the game yet (task 3).
  - **How:** new `src/chronos.ts` (the room). `scene.ts` (new materials: panels, steel, the glow, night glass, screens, the polished floor; the cold lighting), `rooms.ts` (flat ceiling light panels, the cold option), `areas.ts`, `main.ts` (wiring).
  - **Checked on PC:** loaded straight into HQ from a test save. Walked to the ring, the window and the archive, with pictures of each. **60 FPS (worst frame 18 ms), 12–20 draw calls.** No new errors. Not looked at closely: Shaw's desk and the timeline wall. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (1.0, task 2, Shaw, Hayes and the 2048 look, local only):**
  - **Dr. Evelyn Shaw** stands behind her desk: a long white coat over a dark suit, grey-streaked hair in a bun.
  - **Professor Arthur Hayes** stands by his reading table in the archive: an old tweed jacket, grey hair and beard. He's the only one at HQ who looks as if 1888 might suit him.
  - **A technician** stands at the jump desk, facing its screens, in the navy version of the uniform with glowing buttons.
  - All three are made with the same people builder as 1888. They turn to look at you when you come close, but they don't talk yet (task 3).
  - **Your two outfits:** at HQ you wear the grey Chronos uniform (short grey jacket, pale shirt, no hat). Everywhere else, the 1888 coat, top hat and gold scarf. Both bodies move together; changing clothes just shows the other one. It changes automatically with the place you're in.
  - **How:** `people.ts` (the three new people), `player.ts` (the second outfit), `main.ts` (placing them, switching outfits), `chronos.ts` (the technician's spot).
  - **Checked on PC:** pictures of you in the uniform, Shaw at her desk, Hayes in the archive and the technician at the desk. 60 FPS, 13–22 draw calls. Going from HQ to the street switched you back to the coat and top hat. No new errors. (The test page's earlier progress was put back afterwards.)
- **2026-12-07 (1.0, task 3, the briefing and the jump, local only):**
  - **New games start at HQ,** standing in front of the ring and facing down the hall, in the Chronos uniform. Two new objectives come first: "Report to Dr. Shaw" and "Step into the ring" (the second suggests a word with Hayes until you've had one).
  - **Dr. Shaw's briefing** (five pages): the record of Whitechapel in the autumn of 1888 is moving; people who disappeared then are disappearing again from the registers and papers, as if someone were tidying them away. A stranger was asking about them at the time: find him, and any witness. Change as little as you can. It adds a journal clue.
  - **Professor Hayes** (optional, four pages): the people of 1888 will remember what you say; the truth opens doors slowly, a lie opens them quickly and they close behind you; mind where you put your feet. A journal clue too.
  - **The technician** (two lines): where you'll land, and what the jump feels like.
  - **The ring:** it won't send you until Shaw has briefed you (the technician stops you). Step onto the pad and the jump starts: every Chronos light swells brighter, a hum rises and ends in a rush of air, the screen fills slowly with cold white light, and it clears on the street in 1888, in the coat and top hat, with the first objective ("Ask the locals…") and a short note: "Fog, horses, coal smoke."
  - **Old saves aren't affected:** a new game records a "chronos-start" marker. Saves without it skip the two HQ objectives and load where they were, as before.
  - For now the ring can be used again (it just sends you to the street), so nobody can get stuck at HQ. The way home comes in task 4.
  - **How:** `story.ts` (the HQ objectives, Shaw, Hayes, the technician, the ring), `main.ts` (the new-game start at HQ, the jump), `ui.ts`, `index.html` and `style.css` (the white light), `sound.ts` (the jump sound).
  - **Checked on PC:** one new game from the start. The ring refused before the briefing; Shaw, Hayes and the technician all talked; the jump flash showed (picture taken in the street afterwards); arrived at the top of the street in the 1888 clothes with the first street objective; the save said "street". Then the test page's own save was put back, and it still loads in the Red Lion with no HQ objectives. No new errors. **Not checked:** the jump sound (heard by nobody), how it looks on the phone, and the speed during the flash.
- **2026-12-07 (1.0, task 4, the way home and the debrief, local only):**
  - **The way home:** after MISSION COMPLETE, a new objective sends you back to where you arrived, at the top of the street. A marker there ("SIGNAL CHRONOS"): you press the stud in your cuff, the same white light, and you step out of the ring at HQ in the uniform. It works for old finished saves too, since it only needs the book's fate to be decided; saves still in the middle of the mission carry on as before.
  - **Shaw's debrief** (new objective "Report to Dr. Shaw"): she reacts to where Ada went (Nell: "small, quiet, that's how it should be done"; Hale: "Gravesend has records too"; police: "their ledgers have just become very interesting"), to whether you were seen, and to the book (taken: proof somebody is hunting; torn: Rose Marlow and Esther Lane are in the 1901 census now, grown up; burned: nobody will use it, or learn from it).
  - **The 2048 page:** you tell her about the last page, she goes very still, switches off her tablet, and asks you to leave it out of your report. **Your first choice about Chronos itself:** leave it out (she thanks you: "between the two of us, for now") or put it in ("I hope you never find out why I asked"). It goes in the journal as a decision and a clue.
  - **Hayes's question** (new objective): if you saved those girls, who decided they should be saved? A journal clue.
  - **Then** the last objective: the mission is over, and the ring can take you back to Whitechapel whenever you like. Shaw's and Hayes's first lines are replaced by their after-mission ones. The ring works for old saves that never had the briefing.
  - **How:** `story.ts` (the new objectives, the debrief with the choice, Hayes's question, the signal point), `main.ts` (one jump used both ways, the way home).
  - **Checked on PC:** with a test save (Ada with Hale, not seen, the book torn): signalled from the top of the street and arrived at HQ in the uniform; Shaw's debrief gave the Hale, not-seen and torn lines and the choice; chose "put it in", which was saved as a choice and a decision; Hayes asked his question; the last objective showed; the ring sent this save (which never had a briefing) back to 1888. The test page's own save was put back afterwards. No new errors. **Not checked:** the Nell and police lines, the seen line, the take and burn lines, and "leave it out" (written, not played).
- **2026-12-08 (1.0, task 5, the timeline wall, local only):**
  - **On the wall itself:** the line now runs from a bright square for 1888 (left) to a taller one for 2048 (right), with a tick every twenty years. Under it, five glowing bars for the five measures, standing on a faint midline that marks where history stood. They grow or shrink with your decisions (each point shows as 3 cm, so small nudges are visible).
  - **Reading it:** a "READ THE TIMELINE" marker in front of the wall opens a card in the cold Chronos look (blue and white, "CHRONOS · LONDON · 2048" above the title). Before the mission: "Nothing has changed yet." After it: one line per decision about **what the records say now**: Pike's paper, where Ada's life went, whether THE LEGACY saw you, what became of the book, and what your report said about 2048. On the right, the five measures as bars, each with its change (+4, −3, or · for none).
  - **The measures and the nudges** (all small, starting at 50): political stability, technology, public freedom, global conflict, Chronos influence. For example, taking Ada to the police: stability +3, freedom −3; burning the book: technology −2, stability +2; reporting the 2048 page: Chronos influence +5. All the game's own made-up history.
  - The last objective now says: "See what changed on the timeline wall."
  - **How:** new `src/timeline.ts` (the record lines and the nudges), `chronos.ts` (the points, ticks and the five bars), `ui.ts`, `index.html`, `style.css` (the card's Chronos look and bars, two columns), `story.ts` (the wall's marker, the last objective), `main.ts` (opening the card, the bars following your decisions).
  - **Checked on PC:** with a finished test save (Pike told the truth, Ada to the police, seen, the book taken, the page reported): the card showed the five right lines and the sums were right (stability: police +3, book −3 = ·). At phone size (844 × 390) the records and all five bars fit side by side; only the last line and the CLOSE button need a short scroll. The first look at the wall showed it mirrored (2048 on the left); fixed and looked at again. **60 FPS** at the wall, under 35 draw calls. No new errors. The test page's own save was put back. **Not checked:** the other endings' lines (written, not played) and the card on the real phone.
- **2026-12-08 (1.0, task 6, the test pass, local only):** labels changed to Prototype 1.0 (index.html). PC check of a fresh new game: HQ, the timeline wall before the mission, the briefing, the jump, the street; 60 FPS at HQ and in the street; an older save still loads where it was; no new errors. Evaluation in section 22: **Go**. Waiting for the owner's word to upload, then the phone check.
- **2026-12-08 (1.0 uploaded):** the owner confirmed the upload of the 14 changed files, in two commits (the main folder, then `src`). GitHub build #29 passed, including the strict type check (#28 was cancelled because #29 replaced it). The play link shows Prototype 1.0 with no errors.
- **2026-12-08 (1.0 phone check):** the owner played 1.0 on the phone: "looks good". 1.0 is closed.
- **2026-12-08 (1.1 planned):** the owner chose **Polish, part four** as the next step, built as a whole milestone (all build tasks in one go, then a stop for the test pass and the upload). Plan in section 23: a better jump, a clearer timeline, cards that fit the phone, Whitechapel after the mission. Waiting for approval.
- **2026-12-08 (1.1 built, local only):** the owner approved the 1.1 plan with the defaults and asked for it to be built in one go. Tasks 1–4 built and checked (a better jump, a clearer timeline, cards that fit the phone, Whitechapel after the mission), then task 5: labels to 1.1 and a fresh-game check. Details in section 24. **Go**; waiting for the owner's word to upload.
- **2026-12-08 (1.1 uploaded):** on the owner's word, 8 files in two commits (the main folder, then `src`). GitHub builds #30 and #31 passed; the play link shows Prototype 1.1 with no errors.
- **2026-12-08 (1.1 phone check):** the owner played 1.1 on the phone: "check is good". 1.1 is closed.
- **2026-12-08 (1.2 planned):** the owner chose the **second mission** as the next step, set in **Paris, 1889** (the great exhibition, under the new iron tower). Plan in section 25: 1.2 is its first chapter (two missions in the game, the Paris briefing and a ring that asks where to, the Champ de Mars, the people of Paris, chapter one's story and first choice). Waiting for approval.
- **2026-12-08 (1.2 built, local only):** the owner approved the 1.2 plan with the defaults, built in one go. Tasks 1–5 built and checked (two missions in the game, the Paris briefing and the ring that asks where to, the Champ de Mars and its tower, the people of Paris, chapter one's story with the guard's choice), then task 6: labels to 1.2, going home from Paris and back to Whitechapel. Details in section 26. **Go**; waiting for the owner's word to upload.
  - **How:** new `src/paris.ts` (the avenue, the tower, the sky, the Société's pavilion inside) and `src/paris-story.ts` (mission two's objectives, people, clues, the choice and the card); `story.ts` (mission one hands over to mission two), `journal.ts` (the mission name per objective), `main.ts` (Paris, its people, the ring's destination, the card), `people.ts` (the six Parisians and the couple), `figure.ts` (boater, kepi, bustle), `player.ts` (the Paris outfit), `scene.ts` and `areas.ts` (the warm evening), `world.ts` (lamp glows in any colour), `camera.ts` (it can be tilted, to look up at the tower on arrival), `ui.ts` (the card's mission name), `index.html` (labels).
- **2026-12-08 (1.2 uploaded):** on the owner's word ("Yes, upload 1.2"), 15 files went up in two commits. Build #33 passed, including the strict type check (#32 was cancelled because #33 replaced it). The play link shows "PROTOTYPE 1.2 · DEV" with no console errors. Next: the owner's phone check, mostly of Paris (speed, the tower, the chapter card).
- **2026-12-08 (1.2 phone check):** the owner played 1.2 on the iPhone: "check is good". 1.2 is done.
- **2026-12-08 (1.3 planned):** the owner asked for the 1.3 plan: Paris chapter two, "The view from the tower" (section 27). Waiting for approval.
- **2026-12-08 (1.3 built, local only):** the owner approved the 1.3 plan with the defaults, built in one go. Tasks 1–5 built and checked (night on the Champ de Mars, Céleste's room and the letter's puzzle, Gaston's three ways, the new people, the tower's first floor and the second choice), then task 6: labels to 1.3. Details in section 28. **Go**; waiting for the owner's word to upload.
- **2026-12-08 (1.3 uploaded):** on the owner's word ("Yes, upload 1.3"), 12 files went up in three commits. Build #36 passed, including the strict type check (#34 and #35 were cancelled because #36 replaced them). The play link shows "PROTOTYPE 1.3 · DEV" with no console errors. Next: the owner's phone check, mostly the night avenue and the tower deck (speed, the view, the card).
- **2026-12-08 (1.3 phone check):** the owner played 1.3 on the iPhone: "check is good". 1.3 is done.
- **2026-12-09 (1.4 planned):** the owner asked to continue with 1.4: Paris chapter three and the end of the second mission, "The top of the tower" (section 29). Waiting for approval.
- **2026-12-10 (1.4 built):** the owner approved section 29 with the defaults. Built in one go: the top of the tower at dawn, the three ways up, the man in grey and the heart's fate, MISSION COMPLETE, the Paris debrief, Hayes's last word, Paris on the timeline wall, and Paris afterwards. PC test pass in section 30.
- **2026-12-10 (1.4 uploaded):** the owner said "Yes, upload 1.4". 9 files uploaded through the GitHub page in three commits (main, tools, src). Waiting for the owner's phone check.
- **2026-12-10 (1.4 phone check):** the owner: "looks good. move on." 1.5 planned: the third mission, chapter one (section 31). Waiting for approval.
- **2026-12-10 (1.5 built):** the owner approved section 31 with the defaults. Built in one go: mission three, Shaw's third briefing, the ring's Lisbon answer, the 1908 outfit, the Rua do Mirante, six new people, chapter one and its card. PC test pass in section 32. Waiting for the owner's word to upload.
- **2026-12-10 (1.5, the owner's feedback):** "the cobble stone streets should look more refined". The road is now small granite setts laid in overlapping fans, each stone its own shade with a worn lighter edge; the pavements are white limestone calçada cubes of about 5 cm. (The old texture was also stretched along the street; fixed.) Checked on PC from the top of the street.
- **2026-12-10 (1.5 uploaded):** the owner said "upload 1.5". 9 files went up through the GitHub page in three commits (main, tools, src). Build #42 passed, including the strict type check (#40 and #41 were cancelled because #42 replaced them). The play link shows "PROTOTYPE 1.5 · DEV" with no console errors. Next: the owner's phone check, mostly Lisbon (speed, the cobbles, the view from the terrace).
- **2026-12-10 (1.5 phone check):** the owner played 1.5 on the iPhone: "looks good". 1.5 is done.
- **2026-12-10 (1.6 planned):** the owner asked for the 1.6 plan: Lisbon chapter two, "The room at the top" (section 33). Waiting for approval.
- **2026-12-10 (1.6 built, local only):** Lisbon chapter two, "The room at the top": the street by night and by morning, the Pensão Estrela (hall and her room), Dona Fernanda and the night watchman, the three ways in (with the tram ride), Clara's story, the shipping-news puzzle, the second choice and the END OF CHAPTER TWO card. Also: the Lisbon people now have their idle movement (missed in 1.5). Tested on the PC (section 34). Not uploaded yet.
- **2026-12-10:** The owner said "not yet" to uploading 1.6, then "move on". Drafted the 1.7 plan (section 35); the owner approved it with the defaults.
- **2026-12-10 (1.7 built, local only):** Lisbon chapter three, "Belém": the 31st of October, the tram down the river, Belém at dusk (the quay, the fort, the Minerva, the way of light), Senhor Bento, Mr. Kell and Dr. Shaw in 1908, the tide puzzle, the last choice and its three endings, the MISSION COMPLETE card, Shaw's debrief and Hayes's confession. Tested on the PC (section 36). Not uploaded yet.
- **2026-12-10 (1.6 and 1.7 uploaded):** the owner said "upload both". Three commits: the labels and this plan, the test-page hook, and the game code (src: main.ts, lisbon.ts, lisbon-story.ts, people.ts, and the new belem.ts). Build #45 passed (the type check too); the play link shows Prototype 1.7 and loads with no errors. Next: the owner's phone check.
- **2026-12-10 (1.7 phone check):** the owner played 1.6 and 1.7 on the iPhone: "looks good". The Lisbon mission is done.
- **2026-12-10 (1.8 planned):** the owner asked for the 1.8 plan: the fourth mission begins, "Upstairs" (section 37). The owner approved it with the defaults.
- **2026-12-10 (1.8 built):** the Board floor, the Board, Venice in carnival, the people in masks and chapter one (section 38). Tested on the PC; the owner's save restored.
- **2026-12-10 (1.8, not yet):** the owner said "not yet" to uploading 1.8. It stays local until they say so.
- **2026-12-10 (1.9 planned):** the owner said "move on": the 1.9 plan, "Midnight" (section 39). Waiting for approval.
- **2026-12-10 (1.9 built):** midnight in Venice, the back room, Tomas and Lucia, chapter two (section 40). Tested on the PC; the owner's save restored.
- **2026-12-10 (1.9, not yet):** the owner said "not yet" to uploading 1.8 and 1.9. Both stay local until they say so.
- **2026-12-10 (1.10 planned):** the owner said "move on": the 1.10 plan, "The Glass Island", the end of UPSTAIRS (section 41). Waiting for approval.
- **2026-12-10 (1.10 built):** the glass island, the crossing, Orso and Vale, chapter three and the end of UPSTAIRS (section 42). Tested on the PC; the owner's save restored.
- **2026-12-10 (1.10, not yet):** the owner said "not yet" to uploading 1.8, 1.9 and 1.10. All three stay local until they say so.
- **2026-12-10 (1.11 planned):** the owner said "move on": the 1.11 plan, "The Seventh Ripple", the fifth mission (section 43). Waiting for approval.
- **2026-12-10 (1.11 built):** Lisbon on the timeline wall, Kade and Hayes, New York and the Golden Hour, chapter one of THE SEVENTH RIPPLE (section 44). Tested on the PC; the owner's save restored.
- **2026-12-10 (uploaded):** 1.8 to 1.11 uploaded in three commits (root, tools, src: 17 files); build #48 passed (type check included); the play link shows PROTOTYPE 1.11 and loads with no errors. Then paused at the owner's request.
- **2026-12-10 (1.12 planned):** the owner said "continue": the 1.12 plan, "Tomorrow Night", THE SEVENTH RIPPLE chapter two (section 45). Waiting for approval.
- **2026-12-10 (1.12 built):** chapter two of THE SEVENTH RIPPLE: the advice and the gift, the next night, Crane's rooftop, Miss Hale, the last choice (section 46). Tested on the PC.
- **2026-12-10 (1.12 uploaded):** three commits (root, tools, src: 8 files) after the owner signed the browser pane back in to GitHub; build #51 passed (type check included); the play link shows PROTOTYPE 1.12 and loads with no errors.
- **2026-12-10 (1.13 planned):** the owner said "move on": the 1.13 plan, "The Cellar", the end of THE SEVENTH RIPPLE (section 47). Waiting for approval.
- **2026-12-10 (1.13 built):** the owner approved section 47 with the defaults. Built: Miss Hale's letter, New Year's Eve on the street, the cellar, chapter three and the end of THE SEVENTH RIPPLE (section 48). Tested on the PC; the owner's save restored. Waiting for the word to upload.
- **2026-12-10 (1.13, not yet):** the owner said "not yet" to uploading 1.13. It stays local until they say so.
- **2026-12-10 (1.14 planned):** the owner said "move on": the 1.14 plan, "The Crystal", the sixth mission begins (section 49). Waiting for approval.
- **2026-12-10 (1.14 built):** the owner approved section 49 with the defaults. Built: the crystal at Chronos, Alpweg and the Sonnhorn Observatory, the summer outfit, the clear daylight, chapter one of THE CRYSTAL (section 50). Tested on the PC; the owner's save restored. 1.13 and 1.14 wait to be uploaded together.
- **2026-12-10 (the road to the end):** the owner decided the game's length: after THE CRYSTAL is finished, two more missions with two chapters each, Rome 44 BC and Berlin 1933 (section 51).
- **2026-12-10 (cameos):** the owner asked for a real historical cameo in every mission, each with a two-answer question that leaves a small detail elsewhere. Built the five for the old missions (section 52). The owner also said to stop waiting for plan and test approvals from now on.
- **2026-12-10 (1.15 built):** THE CRYSTAL, chapter two: the night of the shooting stars, Frau Zurbriggen's hut, Herr Voss, Dr. Brandt's decision, and the Einstein cameo (section 53). Checked on the PC.
- **2026-12-10 (1.16 built):** THE CRYSTAL, chapter three and the mission's end: the dawn, the experiment, who keeps crystal fourteen, and the bill of sale at Chronos (section 54). Checked on the PC.
- **2026-12-10 (1.17 built):** THE IDES, chapter one: the echo from Rome, Hayes's coin, the street by the Forum, Lycus's stone and the Cicero cameo (section 55). Checked on the PC.
- **2026-12-10 (1.18 built):** THE IDES, chapter two: dusk in Rome, the room over the wine shop, Dr. Hedda Wolff, the mission card, Hayes, and the timeline entries (section 56). Checked on the PC.
- **2026-12-10 (1.19 built):** THE LEGACY, chapter one: Berlin, 30 January 1933, the Gesellschaft's house, Paul Adler and the Lise Meitner cameo (section 57). Checked on the PC.
- **2026-12-10 (1.20 built):** THE LEGACY, chapter two, the end of the game: the hall, the cellar ring, Professor Lenz, the mission and THE END cards, Hayes's last debrief, the timeline entries (section 58). Checked on the PC.
- **2026-12-10 (uploaded):** 1.13 to 1.20 uploaded to GitHub: all of `src/`, `index.html`, `DEVELOPMENT_PLAN.md` and `tools/make-test-page.ps1`. Before the upload, the strict type check on the test page found one slip in `src/berlin-story.ts` (the photograph's last line); it was fixed.
- **2026-12-10 (version 1.0):** the finished game no longer says "prototype": the tab title is now just THE BUTTERFLY (D)EFFECT, and the label under it reads VERSION 1.0 (it said PROTOTYPE 1.20 · DEV). Uploaded.
- **2026-12-10 (version 1.0, finishing touches; checked on the PC):**
  - **Main menu on launch** (`src/menu.ts`, new): NEW GAME (asks first if there's a saved game, because it erases it), CONTINUE (greyed out with no save), QUIT (asks first, then a "THANK YOU FOR PLAYING MY GAME" screen with a way back to the menu; a web page can't close its own window). Nothing in the game reacts while the menu is up. After NEW GAME the page reloads straight into the new game, without the menu. The old "WELCOME BACK" notice is gone (CONTINUE replaces it). The journal's NEW GAME button stays.
  - **Loading screen names the destination:** "LOADING ROME…", "LOADING BERLIN…" and so on, from the saved game's place ("LOADING CHRONOS, LONDON…" for a new game). It's a small script in `index.html`, so it shows before the game has downloaded. The local test page leaves it out, so it was checked by running it on its own for seven places.
  - **Smaller reading text:** the conversation box, journal, chapter cards, journal note, objective, hint and menu are all 15% smaller (CSS zoom 0.85, in `src/style.css`).
  - Not checked: the phone.
  - Uploaded to GitHub the same day.
- **2026-12-10 (version 1.0, MAIN MENU button; checked on the PC):** a MAIN MENU button at the top right, left of SOUND. It first asks "Do you want to save your game before going to the main menu?": YES, SAVE / NO / CANCEL. Then the main menu (CONTINUE carries straight on). While the menu is up the game isn't saved automatically, so NO really leaves the last save as it was, and QUIT after NO doesn't save either (the thank-you screen then says the game is as last saved). Not checked: the phone, where the top-right row is now three buttons.
- **2026-12-10 (version 1.0, FPS button; checked on the PC):** a "30 FPS" / "60 FPS" button at the top right, left of MAIN MENU. Every launch starts at 30 (it isn't remembered). At 30 the game skips every other screen refresh. Measured: 30, 60, then 30 again. The F-key counter (`src/stats.ts`) now counts the frames really drawn, so it shows 30 at 30. Not checked: the phone (the top-right row is now four buttons).
- **2026-12-10 (version 1.0, phone joystick running; checked on the PC with the joystick forced on):** pushing the joystick to its edge now walks; running starts only after the stick has stayed at the edge for 1 second, and the knob glows gold while running. Moving back inside the edge, or letting go, stops running at once. Measured: walk 3.4, then run 6.5 after the second. Also a guard so the joystick can't divide by zero when it has no size. Shift on the PC still runs straight away. Not checked: a real phone.
  - The MAIN MENU button, FPS button and joystick change were uploaded to GitHub the same day.
- **2026-12-10 (version 1.0, faster launch; checked on the PC):** the game took about 32 s to start on this PC (more on a phone). Timing showed the places took ~3 s and **building people ~28 s** (about 0.25 s each: sculpted head, hair, clothes, skeleton). Now:
  - **People** (`src/people.ts`): where each person stands is set at launch, but their body is built the first time they're in sight (`buildPeopleInSight`, every frame, for anyone enabled without a body). Changing place happens behind a fade or the ring's light, so the build isn't seen. People who aren't here are no longer animated either.
  - **The player** (`src/player.ts`): each outfit is built the first time it's worn, not all nine at launch; only the worn one is posed each frame.
  - Result: launch about 3 s on this PC (3 of 112 people built at Chronos). Checked: every jump and several doors (Gazette, Paris and the tower, Lisbon and Belém, Venice and the island, New York and the club, the Alps, Rome, Berlin, home, the Board floor), with no errors; Rome looked right (tunic, townspeople). `window.__peopleBuilt()` reports how many are built (for testing).
  - Not checked: a real phone; the first visit to a place now has a short extra pause behind the fade.
- **2026-12-10 (version 1.0, togas in Rome; checked on the PC):** a new `toga` option for figures (`src/figure.ts`): ankle-length in the coat colour, a thick roll of drape from the left shoulder across the chest to the right hip and round the back, painted in the optional `togaStripe` colour (the toga's own colour, a little shaded, when plain). (A first try also had a flat panel hanging down the front with the stripe on it; removed at the owner's request, the colour belongs on the roll.) No lapels, tie, bodice or buttons under it. Cicero: white with a purple roll (`src/cameos.ts`). The player in Rome: white with a red roll (`src/player.ts`). Felix beige, Drusilla grey, Lycus white, Marcus light beige, all plain (`src/people.ts`). Dr. Wolff keeps her grey cloak (she's the woman from 1933 in disguise, and the same look is used in Berlin). Not checked: a real phone.
- **2026-12-10 (version 1.0, full screen from the main menu):** browsers only allow full screen from a tap or click, so every main-menu button now also asks for full screen (`goFullscreen` in `src/fullscreen.ts`, called from `src/menu.ts`), landscape-locked where supported. NEW GAME reloads the page, which leaves full screen, so a flag brings it back with the first tap or key after the reload. Where the browser refuses (iPhone Safari, which has no full screen for web pages; the home-screen app is already full screen), nothing happens and nothing breaks. Checked: each menu button asks for it (counted). Not seen working: the built-in test browser blocks full screen altogether (the old FULL SCREEN button too), so it needs a check in Chrome or Edge.
  - The faster launch, the togas and full screen from the menu were uploaded to GitHub the same day.
- **Files changed since the last upload:** none.
