import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to handle the gap between the lines (in multi-line captions). ENABLED: Fill with
 * the captions background color (as specified in the input captions). DISABLED: Leave the gap
 * unfilled
 */
export const FillLineGap = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type FillLineGap = (typeof FillLineGap)[keyof typeof FillLineGap] | (string & {});

export const fillLineGapSchema: EnumSchema<FillLineGap> = s.enumOf<FillLineGap>(FillLineGap);
