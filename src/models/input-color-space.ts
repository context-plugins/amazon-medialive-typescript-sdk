import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The color space of the input. */
export const InputColorSpace = {
  Hdr10: "HDR10",
  Hlg2020: "HLG_2020",
  Rec601: "REC_601",
  Rec709: "REC_709",
} as const;
export type InputColorSpace = (typeof InputColorSpace)[keyof typeof InputColorSpace] | (string & {});

export const inputColorSpaceSchema: EnumSchema<InputColorSpace> = s.enumOf<InputColorSpace>(InputColorSpace);
