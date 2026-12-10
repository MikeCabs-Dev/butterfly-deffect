// "Areas" are the places the player can be in: the street, the newspaper office, and later more.
// Each area says where you can walk, what you bump into, how high the floor is, where the camera may go,
// and how it is lit.
import { Light, TransformNode } from "@babylonjs/core";

// A rectangle on the ground (x/z), in metres.
export type Rect = { minX: number; maxX: number; minZ: number; maxZ: number };

// A round obstacle the player can't walk through (lamp posts, people). r = radius in metres.
export type Obstacle = { x: number; z: number; r: number };

export type Area = {
  name: string;
  location: string;                       // shown at the top right, e.g. "WHITECHAPEL · LONDON · 1888"
  walls: Rect;                            // the player stays inside this rectangle
  obstacles: Obstacle[];                  // round things (lamp posts, people)
  blocks: Rect[];                         // rectangular things (furniture)
  floorHeight: (x: number, z: number) => number;
  camera: Rect & { maxY: number };        // the camera stays inside this box (maxY = ceiling)
  ambient: number;                        // general light level
  sun: boolean;                           // daylight from outside on/off
  cold?: boolean;                         // indoors with cool white light instead of warm (Chronos HQ, 2048)
  warm?: boolean;                         // outdoors on a warm spring evening, with a light haze (Paris, 1889)
  night?: boolean;                        // outdoors after dark (Paris from chapter two; can change with the story)
  clear?: boolean;                        // (1.14) outdoors on a bright, clear day (the Alps, 1905)
  fog?: number;                           // this place's own haze density at night (default: scene.ts)
  viewDistance?: number;                  // how far the camera draws (default 150 m; the tower sees Paris far below)
  lights: Light[];                        // extra lights that are only on in this area
  nodes: TransformNode[];                 // its scenery and people: only drawn while you're in this area
};
