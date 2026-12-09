import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Choose a timecode burn-in output position */
export const Position = {
  BottomCenter: "BOTTOM_CENTER",
  BottomLeft: "BOTTOM_LEFT",
  BottomRight: "BOTTOM_RIGHT",
  MiddleCenter: "MIDDLE_CENTER",
  MiddleLeft: "MIDDLE_LEFT",
  MiddleRight: "MIDDLE_RIGHT",
  TopCenter: "TOP_CENTER",
  TopLeft: "TOP_LEFT",
  TopRight: "TOP_RIGHT",
} as const;
export type Position = (typeof Position)[keyof typeof Position] | (string & {});

export const positionSchema: EnumSchema<Position> = s.enumOf<Position>(Position);
