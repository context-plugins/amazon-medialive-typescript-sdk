import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The MPEG2 Audio coding mode. Valid values are codingMode10 (for mono) or codingMode20 (for
 * stereo).
 */
export const CodingModeMp2Settings = {
  CodingMode10: "CODING_MODE_1_0",
  CodingMode20: "CODING_MODE_2_0",
} as const;
export type CodingModeMp2Settings =
  | (typeof CodingModeMp2Settings)[keyof typeof CodingModeMp2Settings]
  | (string & {});

export const codingModeMp2SettingsSchema: EnumSchema<CodingModeMp2Settings> =
  s.enumOf<CodingModeMp2Settings>(CodingModeMp2Settings);
