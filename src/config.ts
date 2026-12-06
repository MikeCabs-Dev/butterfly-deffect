// All the numbers you might want to tweak live here. Distances are in metres, angles in radians.

// ---- Street layout ----
// The street runs along z. The road goes from x = -5 to 5, with a pavement on each side (5 to 7.5).
// Building fronts stand at x = ±7.5 and form a continuous terrace on both sides.
// Barricades close the street at z = ±STREET_END.
export const ROAD_HALF = 5;
export const FRONT_X = 7.5;
export const STREET_END = 19.5;
export const PAVEMENT_HEIGHT = 0.15;
export const GROUND_LENGTH = 70;

// ---- Player ----
export const PLAYER_START_X = 0;
export const PLAYER_START_Z = 11;
export const PLAYER_START_FACING = Math.PI; // facing down the street
export const PLAYER_RADIUS = 0.4;           // used for collisions
export const WALK_SPEED = 3.1;              // metres per second
export const RUN_SPEED = 6.5;

// ---- Camera ----
export const CAMERA_START_YAW = Math.PI;    // horizontal angle. Math.PI = looking down the street
export const CAMERA_START_PITCH = 0.35;     // vertical angle (0 = level, bigger = looking down from above)
export const CAMERA_START_DISTANCE = 8;     // metres behind the player
export const CAMERA_ZOOM_MIN = 3.5;
export const CAMERA_ZOOM_MAX = 12;
export const CAMERA_HEIGHT = 1.4;           // the camera looks at the player's shoulders
export const CAMERA_MIN_DISTANCE = 1.2;     // closest the camera gets when a wall is behind the player
export const CAMERA_FOV = 0.82;

// ---- Graphics ----
// Phones have very sharp screens (2–3 screen pixels per CSS pixel). Drawing every one of them is slow and hot.
// 1 = draw at normal (CSS) resolution: fast, slightly soft. Raise to 1.5 or 2 if phone FPS stays high.
export const MAX_PIXEL_RATIO = 1;
// The street's gas lamps cast real light on the road and walls. It looks better, but it's the most costly
// part of the lighting. If the street is slow on a phone, set this to false: the lamps still glow, they just don't light things.
export const STREET_LAMP_LIGHTS = true;
