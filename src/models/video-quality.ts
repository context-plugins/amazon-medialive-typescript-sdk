import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Video quality, e.g. 'STANDARD' (Outputs only) */
export const VideoQuality = {
  Standard: "STANDARD",
  Enhanced: "ENHANCED",
  Premium: "PREMIUM",
} as const;
export type VideoQuality = (typeof VideoQuality)[keyof typeof VideoQuality] | (string & {});

export const videoQualitySchema: EnumSchema<VideoQuality> = s.enumOf<VideoQuality>(VideoQuality);
