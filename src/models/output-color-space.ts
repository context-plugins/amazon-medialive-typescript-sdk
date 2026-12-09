import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The color space of the output. */
export const OutputColorSpace = {
  Hdr10: "HDR10",
  Hlg2020: "HLG_2020",
  Rec601: "REC_601",
  Rec709: "REC_709",
} as const;
export type OutputColorSpace = (typeof OutputColorSpace)[keyof typeof OutputColorSpace] | (string & {});

export const outputColorSpaceSchema: EnumSchema<OutputColorSpace> =
  s.enumOf<OutputColorSpace>(OutputColorSpace);
