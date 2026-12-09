import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number
 * of B-frames used for each sub-GOP to improve visual quality.
 */
export const SubgopLength = {
  Dynamic: "DYNAMIC",
  Fixed: "FIXED",
} as const;
export type SubgopLength = (typeof SubgopLength)[keyof typeof SubgopLength] | (string & {});

export const subgopLengthSchema: EnumSchema<SubgopLength> = s.enumOf<SubgopLength>(SubgopLength);
