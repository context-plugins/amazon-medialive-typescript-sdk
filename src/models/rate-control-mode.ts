import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Rate Control Mode. */
export const RateControlMode = {
  Cbr: "CBR",
  Vbr: "VBR",
} as const;
export type RateControlMode = (typeof RateControlMode)[keyof typeof RateControlMode] | (string & {});

export const rateControlModeSchema: EnumSchema<RateControlMode> = s.enumOf<RateControlMode>(RateControlMode);
