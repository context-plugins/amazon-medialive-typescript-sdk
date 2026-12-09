import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the number of B-frames in each sub-GOP. FIXED: Use the value in Num B-frames. DYNAMIC:
 * Optimizes the number of B-frames in each sub-GOP to improve visual quality. Must be FIXED if
 * resolution is greater than 1080p or when using tiled hevc encoding.
 */
export const SubgopLengthH265Settings = {
  Dynamic: "DYNAMIC",
  Fixed: "FIXED",
} as const;
export type SubgopLengthH265Settings =
  | (typeof SubgopLengthH265Settings)[keyof typeof SubgopLengthH265Settings]
  | (string & {});

export const subgopLengthH265SettingsSchema: EnumSchema<SubgopLengthH265Settings> =
  s.enumOf<SubgopLengthH265Settings>(SubgopLengthH265Settings);
