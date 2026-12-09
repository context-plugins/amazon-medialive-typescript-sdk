import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the units for the GOP size: FRAMES or SECONDS. For SECONDS, MediaLive converts the size
 * into a frame count at run time.
 */
export const GopSizeUnits = {
  Frames: "FRAMES",
  Seconds: "SECONDS",
} as const;
export type GopSizeUnits = (typeof GopSizeUnits)[keyof typeof GopSizeUnits] | (string & {});

export const gopSizeUnitsSchema: EnumSchema<GopSizeUnits> = s.enumOf<GopSizeUnits>(GopSizeUnits);
