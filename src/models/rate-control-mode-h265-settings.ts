import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Rate control mode. QVBR: Quality will match the specified quality level except when it is
 * constrained by the maximum bitrate. Recommended if you or your viewers pay for bandwidth. CBR:
 * Quality varies, depending on the video complexity. Recommended only if you distribute your assets
 * to devices that cannot handle variable bitrates. Multiplex: This rate control mode is only
 * supported (and is required) when the video is being delivered to a MediaLive Multiplex in which
 * case the rate control configuration is controlled by the properties within the Multiplex Program.
 */
export const RateControlModeH265Settings = {
  Cbr: "CBR",
  Multiplex: "MULTIPLEX",
  Qvbr: "QVBR",
} as const;
export type RateControlModeH265Settings =
  | (typeof RateControlModeH265Settings)[keyof typeof RateControlModeH265Settings]
  | (string & {});

export const rateControlModeH265SettingsSchema: EnumSchema<RateControlModeH265Settings> =
  s.enumOf<RateControlModeH265Settings>(RateControlModeH265Settings);
