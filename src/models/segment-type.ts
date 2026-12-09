import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the segment type. */
export const SegmentType = {
  Aac: "AAC",
  Fmp4: "FMP4",
} as const;
export type SegmentType = (typeof SegmentType)[keyof typeof SegmentType] | (string & {});

export const segmentTypeSchema: EnumSchema<SegmentType> = s.enumOf<SegmentType>(SegmentType);
