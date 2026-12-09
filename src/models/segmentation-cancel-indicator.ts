import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Corresponds to SCTE-35 segmentation_event_cancel_indicator. */
export const SegmentationCancelIndicator = {
  SegmentationEventNotCanceled: "SEGMENTATION_EVENT_NOT_CANCELED",
  SegmentationEventCanceled: "SEGMENTATION_EVENT_CANCELED",
} as const;
export type SegmentationCancelIndicator =
  | (typeof SegmentationCancelIndicator)[keyof typeof SegmentationCancelIndicator]
  | (string & {});

export const segmentationCancelIndicatorSchema: EnumSchema<SegmentationCancelIndicator> =
  s.enumOf<SegmentationCancelIndicator>(SegmentationCancelIndicator);
