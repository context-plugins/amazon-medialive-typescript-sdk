import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Rate control mode. QVBR: Quality will match the specified quality level except when it is
 * constrained by the maximum bitrate. Recommended if you or your viewers pay for bandwidth. VBR:
 * Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR if you
 * want to maintain a specific average bitrate over the duration of the channel. CBR: Quality
 * varies, depending on the video complexity. Recommended only if you distribute your assets to
 * devices that cannot handle variable bitrates. Multiplex: This rate control mode is only supported
 * (and is required) when the video is b
 */
export const RateControlModeH264Settings = {
  Cbr: "CBR",
  Multiplex: "MULTIPLEX",
  Qvbr: "QVBR",
  Vbr: "VBR",
} as const;
export type RateControlModeH264Settings =
  | (typeof RateControlModeH264Settings)[keyof typeof RateControlModeH264Settings]
  | (string & {});

export const rateControlModeH264SettingsSchema: EnumSchema<RateControlModeH264Settings> =
  s.enumOf<RateControlModeH264Settings>(RateControlModeH264Settings);
