import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This field indicates how the output pixel aspect ratio is specified. If "specified" is selected
 * then the output video pixel aspect ratio is determined by parNumerator and parDenominator, else
 * if "initializeFromSource" is selected then the output pixsel aspect ratio will be set equal to
 * the input video pixel aspect ratio of the first input.
 */
export const ParControl = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type ParControl = (typeof ParControl)[keyof typeof ParControl] | (string & {});

export const parControlSchema: EnumSchema<ParControl> = s.enumOf<ParControl>(ParControl);
