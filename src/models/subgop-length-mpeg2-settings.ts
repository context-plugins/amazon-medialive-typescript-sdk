import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Relates to the GOP structure. If you do not know what GOP is, use the default. FIXED: Set the
 * number of B-frames in each sub-GOP to the value in gopNumBFrames. DYNAMIC: Let MediaLive optimize
 * the number of B-frames in each sub-GOP, to improve visual quality.
 */
export const SubgopLengthMpeg2Settings = {
  Dynamic: "DYNAMIC",
  Fixed: "FIXED",
} as const;
export type SubgopLengthMpeg2Settings =
  | (typeof SubgopLengthMpeg2Settings)[keyof typeof SubgopLengthMpeg2Settings]
  | (string & {});

export const subgopLengthMpeg2SettingsSchema: EnumSchema<SubgopLengthMpeg2Settings> =
  s.enumOf<SubgopLengthMpeg2Settings>(SubgopLengthMpeg2Settings);
