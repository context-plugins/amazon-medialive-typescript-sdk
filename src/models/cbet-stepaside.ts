import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the method of CBET insertion mode when prior encoding is detected on the same layer.
 */
export const CbetStepaside = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type CbetStepaside = (typeof CbetStepaside)[keyof typeof CbetStepaside] | (string & {});

export const cbetStepasideSchema: EnumSchema<CbetStepaside> = s.enumOf<CbetStepaside>(CbetStepaside);
