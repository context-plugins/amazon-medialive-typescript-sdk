import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scte35DeliveryRestrictionsSchema,
  type Scte35DeliveryRestrictions,
} from "./scte35-delivery-restrictions.js";
import {
  segmentationCancelIndicatorSchema,
  type SegmentationCancelIndicator,
} from "./segmentation-cancel-indicator.js";

export type Scte35SegmentationDescriptor = {
  deliveryRestrictions?: Scte35DeliveryRestrictions;
  /**
   * Corresponds to SCTE-35 segment_num. A value that is valid for the specified
   * segmentation_type_id.
   */
  segmentNum?: number;
  /** Corresponds to SCTE-35 segmentation_event_cancel_indicator. */
  segmentationCancelIndicator: SegmentationCancelIndicator;
  /**
   * Corresponds to SCTE-35 segmentation_duration. Optional. The duration for the time_signal, in 90
   * KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. Enter time in 90 KHz
   * clock ticks. If you do not enter a duration, the time_signal will continue until you insert a
   * cancellation message.
   */
  segmentationDuration?: number;
  /** Corresponds to SCTE-35 segmentation_event_id. */
  segmentationEventId: number;
  /**
   * Corresponds to SCTE-35 segmentation_type_id. One of the segmentation_type_id values listed in
   * the SCTE-35 specification. On the console, enter the ID in decimal (for example, "52"). In the
   * CLI, API, or an SDK, enter the ID in hex (for example, "0x34") or decimal (for example, "52").
   */
  segmentationTypeId?: number;
  /**
   * Corresponds to SCTE-35 segmentation_upid. Enter a string containing the hexadecimal
   * representation of the characters that make up the SCTE-35 segmentation_upid value. Must contain
   * an even number of hex characters. Do not include spaces between each hex pair. For example, the
   * ASCII "ADS Information" becomes hex "41445320496e666f726d6174696f6e.
   */
  segmentationUpid?: string;
  /**
   * Corresponds to SCTE-35 segmentation_upid_type. On the console, enter one of the types listed in
   * the SCTE-35 specification, converted to a decimal. For example, "0x0C" hex from the
   * specification is "12" in decimal. In the CLI, API, or an SDK, enter one of the types listed in
   * the SCTE-35 specification, in either hex (for example, "0x0C" ) or in decimal (for example,
   * "12").
   */
  segmentationUpidType?: number;
  /**
   * Corresponds to SCTE-35 segments_expected. A value that is valid for the specified
   * segmentation_type_id.
   */
  segmentsExpected?: number;
  /**
   * Corresponds to SCTE-35 sub_segment_num. A value that is valid for the specified
   * segmentation_type_id.
   */
  subSegmentNum?: number;
  /**
   * Corresponds to SCTE-35 sub_segments_expected. A value that is valid for the specified
   * segmentation_type_id.
   */
  subSegmentsExpected?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35SegmentationDescriptorSchema: Schema<Scte35SegmentationDescriptor> =
  s.object<Scte35SegmentationDescriptor>(
    {
      deliveryRestrictions: s.optional(s.lazy(() => scte35DeliveryRestrictionsSchema)),
      segmentNum: s.optional(s.int()),
      segmentationCancelIndicator: segmentationCancelIndicatorSchema,
      segmentationDuration: s.optional(s.int()),
      segmentationEventId: s.int(),
      segmentationTypeId: s.optional(s.int()),
      segmentationUpid: s.optional(s.string()),
      segmentationUpidType: s.optional(s.int()),
      segmentsExpected: s.optional(s.int()),
      subSegmentNum: s.optional(s.int()),
      subSegmentsExpected: s.optional(s.int()),
      _keysMap: {
        deliveryRestrictions: "DeliveryRestrictions",
        segmentNum: "SegmentNum",
        segmentationCancelIndicator: "SegmentationCancelIndicator",
        segmentationDuration: "SegmentationDuration",
        segmentationEventId: "SegmentationEventId",
        segmentationTypeId: "SegmentationTypeId",
        segmentationUpid: "SegmentationUpid",
        segmentationUpidType: "SegmentationUpidType",
        segmentsExpected: "SegmentsExpected",
        subSegmentNum: "SubSegmentNum",
        subSegmentsExpected: "SubSegmentsExpected",
      },
    },
    { additionalProperties: s.json() },
  );
