import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the AFD values that MediaLive will write into the video encode. If you do not know what
 * AFD signaling is, or if your downstream system has not given you guidance, choose AUTO. AUTO:
 * MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are
 * valid). FIXED: MediaLive will use the value you specify in fixedAFD.
 */
export const AfdSignalingMpeg2Settings = {
  Auto: "AUTO",
  Fixed: "FIXED",
  None: "NONE",
} as const;
export type AfdSignalingMpeg2Settings =
  | (typeof AfdSignalingMpeg2Settings)[keyof typeof AfdSignalingMpeg2Settings]
  | (string & {});

export const afdSignalingMpeg2SettingsSchema: EnumSchema<AfdSignalingMpeg2Settings> =
  s.enumOf<AfdSignalingMpeg2Settings>(AfdSignalingMpeg2Settings);
