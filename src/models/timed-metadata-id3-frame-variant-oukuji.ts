import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates ID3 frame that has the timecode. */
export const TimedMetadataId3FrameVariantOukuji = {
  None: "NONE",
  Priv: "PRIV",
  Tdrl: "TDRL",
} as const;
export type TimedMetadataId3FrameVariantOukuji =
  | (typeof TimedMetadataId3FrameVariantOukuji)[keyof typeof TimedMetadataId3FrameVariantOukuji]
  | (string & {});

export const timedMetadataId3FrameVariantOukujiSchema: EnumSchema<TimedMetadataId3FrameVariantOukuji> =
  s.enumOf<TimedMetadataId3FrameVariantOukuji>(TimedMetadataId3FrameVariantOukuji);
