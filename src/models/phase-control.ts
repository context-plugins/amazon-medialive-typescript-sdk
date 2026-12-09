import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used
 * for 3/2 coding mode.
 */
export const PhaseControl = {
  NoShift: "NO_SHIFT",
  Shift90Degrees: "SHIFT_90_DEGREES",
} as const;
export type PhaseControl = (typeof PhaseControl)[keyof typeof PhaseControl] | (string & {});

export const phaseControlSchema: EnumSchema<PhaseControl> = s.enumOf<PhaseControl>(PhaseControl);
