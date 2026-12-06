# THE BUTTERFLY (D)EFFECT — Prototype 0.1

A first browser-based 3D prototype for the game. Built with Babylon.js, TypeScript and Vite.

## What is included

- Third-person camera following a simple stylized player character.
- Small procedural Victorian street environment.
- Keyboard controls (WASD / arrow keys).
- Shift to run.
- NPC conversation interaction (E).
- Newspaper-office plaque examination (E).
- Landscape mobile interface with virtual joystick, RUN and INTERACT buttons.
- Responsive layout for desktop and mobile browsers.

This is a greybox/early visual prototype, not a finished level. Buildings and characters are procedural placeholders. The next development step is to improve character animation, collision/navigation, building interiors and the investigation system.

## Requirements

Install Node.js (LTS) from https://nodejs.org/

## Run locally

1. Extract the ZIP.
2. Open a terminal in the extracted `the_butterfly_effect_prototype` folder.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address Vite prints, usually `http://localhost:5173`.

For a production build:

```bash
npm run build
```

The generated website will be in the `dist` folder.

## Controls

### PC
- W / A / S / D or arrow keys: move.
- Shift: run.
- E: interact.
- Mouse: no camera control in this first prototype; the camera follows the character.

### Mobile
- Hold and drag the left virtual joystick to move.
- RUN button to run.
- INTERACT button when near a person or object.
- Hold the phone horizontally.

## Important notes

- The game runs in a browser, but the development project needs Node.js and a local development server.
- It is not yet hosted publicly. To share it by link, the built `dist` folder can later be deployed to a static hosting service.
- For mobile testing on a physical phone, the development server and phone must be on the same Wi-Fi network; use the network URL printed by Vite if available.
- This prototype intentionally uses simple geometry so we can test the gameplay before investing in art assets.
