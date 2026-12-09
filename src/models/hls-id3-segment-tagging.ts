import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** State of HLS ID3 Segment Tagging */
export const HlsId3SegmentTagging = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type HlsId3SegmentTagging =
  | (typeof HlsId3SegmentTagging)[keyof typeof HlsId3SegmentTagging]
  | (string & {});

export const hlsId3SegmentTaggingSchema: EnumSchema<HlsId3SegmentTagging> =
  s.enumOf<HlsId3SegmentTagging>(HlsId3SegmentTagging);
