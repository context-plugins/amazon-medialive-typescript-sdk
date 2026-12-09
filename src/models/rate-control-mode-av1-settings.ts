import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Rate control mode. QVBR: Quality will match the specified quality level except when it is
 * constrained by the maximum bitrate. Recommended if you or your viewers pay for bandwidth. CBR:
 * Quality varies, depending on the video complexity. Recommended only if you distribute your assets
 * to devices that cannot handle variable bitrates.
 */
export const RateControlModeAv1Settings = {
  Cbr: "CBR",
  Qvbr: "QVBR",
} as const;
export type RateControlModeAv1Settings =
  | (typeof RateControlModeAv1Settings)[keyof typeof RateControlModeAv1Settings]
  | (string & {});

export const rateControlModeAv1SettingsSchema: EnumSchema<RateControlModeAv1Settings> =
  s.enumOf<RateControlModeAv1Settings>(RateControlModeAv1Settings);
