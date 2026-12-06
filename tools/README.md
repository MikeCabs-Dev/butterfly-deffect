# Test tools

These let the game run on this PC without installing Node.js. They are for testing only: they are not part of the game, and GitHub doesn't use them to build the play link.

| File | What it does |
|---|---|
| `serve-test.ps1` | A tiny local web server at http://localhost:5180/. Every time the page loads, it rebuilds the test page from the current project files. It also serves project files at `/raw/<path>`, which Claude uses when uploading to GitHub. Only this computer can reach it. |
| `make-test-page.ps1` | Builds the test page: one HTML file that loads Babylon.js and the TypeScript compiler from their official websites and compiles the game inside the browser. The page is written to the Windows temp folder, not into the project. |

**Starting it:**
- **In Claude:** the "local-test" entry in `.claude/launch.json` (in the folder above this project) starts the server and opens the page in Claude's browser.
- **By hand:** in PowerShell, from this project folder, run the command below. Then open http://localhost:5180/ in a browser.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\serve-test.ps1
```

**Differences from the real game:**
- **Load time:** compiling in the browser makes loading slower, so measure load time on the play link instead.
- **Test hook:** the test page adds `window.__game` (and `window.__testErrors`), so test scripts can move the player straight to a spot and check for errors. The real game has neither.
- **No type check:** the page doesn't check TypeScript types. GitHub's build does that on every upload.
