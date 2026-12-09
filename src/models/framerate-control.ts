import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This field indicates how the output video frame rate is specified. If "specified" is selected
 * then the output video frame rate is determined by framerateNumerator and framerateDenominator,
 * else if "initializeFromSource" is selected then the output video frame rate will be set equal to
 * the input video frame rate of the first input.
 */
export const FramerateControl = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type FramerateControl = (typeof FramerateControl)[keyof typeof FramerateControl] | (string & {});

export const framerateControlSchema: EnumSchema<FramerateControl> =
  s.enumOf<FramerateControl>(FramerateControl);
