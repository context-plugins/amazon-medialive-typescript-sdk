import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the bit depth for the output encode. Choose a value. Or leave the field empty to use
 * the default, which is 8 bit.
 */
export const BitDepth = {
  Depth10: "DEPTH_10",
  Depth8: "DEPTH_8",
} as const;
export type BitDepth = (typeof BitDepth)[keyof typeof BitDepth] | (string & {});

export const bitDepthSchema: EnumSchema<BitDepth> = s.enumOf<BitDepth>(BitDepth);
