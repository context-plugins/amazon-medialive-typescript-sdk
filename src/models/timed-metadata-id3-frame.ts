import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates ID3 frame that has the timecode. */
export const TimedMetadataId3Frame = {
  None: "NONE",
  Priv: "PRIV",
  Tdrl: "TDRL",
} as const;
export type TimedMetadataId3Frame =
  | (typeof TimedMetadataId3Frame)[keyof typeof TimedMetadataId3Frame]
  | (string & {});

export const timedMetadataId3FrameSchema: EnumSchema<TimedMetadataId3Frame> =
  s.enumOf<TimedMetadataId3Frame>(TimedMetadataId3Frame);
