import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** useInputSegmentation has been deprecated. The configured segment size is always used. */
export const SegmentationMode = {
  UseInputSegmentation: "USE_INPUT_SEGMENTATION",
  UseSegmentDuration: "USE_SEGMENT_DURATION",
} as const;
export type SegmentationMode = (typeof SegmentationMode)[keyof typeof SegmentationMode] | (string & {});

export const segmentationModeSchema: EnumSchema<SegmentationMode> =
  s.enumOf<SegmentationMode>(SegmentationMode);
