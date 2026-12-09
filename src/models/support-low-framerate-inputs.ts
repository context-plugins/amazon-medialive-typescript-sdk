import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Adjusts video input buffer for streams with very low video framerates. This is commonly set to
 * enabled for music channels with less than one video frame per second.
 */
export const SupportLowFramerateInputs = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SupportLowFramerateInputs =
  | (typeof SupportLowFramerateInputs)[keyof typeof SupportLowFramerateInputs]
  | (string & {});

export const supportLowFramerateInputsSchema: EnumSchema<SupportLowFramerateInputs> =
  s.enumOf<SupportLowFramerateInputs>(SupportLowFramerateInputs);
