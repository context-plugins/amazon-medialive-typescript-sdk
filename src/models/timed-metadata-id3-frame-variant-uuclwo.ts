import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to none if you don't want to insert a timecode in the output. Otherwise choose the frame type
 * for the timecode.
 */
export const TimedMetadataId3FrameVariantUuclwo = {
  None: "NONE",
  Priv: "PRIV",
  Tdrl: "TDRL",
} as const;
export type TimedMetadataId3FrameVariantUuclwo =
  | (typeof TimedMetadataId3FrameVariantUuclwo)[keyof typeof TimedMetadataId3FrameVariantUuclwo]
  | (string & {});

export const timedMetadataId3FrameVariantUuclwoSchema: EnumSchema<TimedMetadataId3FrameVariantUuclwo> =
  s.enumOf<TimedMetadataId3FrameVariantUuclwo>(TimedMetadataId3FrameVariantUuclwo);
