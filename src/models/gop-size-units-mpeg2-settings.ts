import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If
 * you do not plan to change the default gopSize, leave the default. If you specify SECONDS,
 * MediaLive will internally convert the gop size to a frame count.
 */
export const GopSizeUnitsMpeg2Settings = {
  Frames: "FRAMES",
  Seconds: "SECONDS",
} as const;
export type GopSizeUnitsMpeg2Settings =
  | (typeof GopSizeUnitsMpeg2Settings)[keyof typeof GopSizeUnitsMpeg2Settings]
  | (string & {});

export const gopSizeUnitsMpeg2SettingsSchema: EnumSchema<GopSizeUnitsMpeg2Settings> =
  s.enumOf<GopSizeUnitsMpeg2Settings>(GopSizeUnitsMpeg2Settings);
