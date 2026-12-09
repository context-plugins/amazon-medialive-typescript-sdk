import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures whether SCTE 35 passthrough triggers segment breaks in all output groups that use
 * segmented outputs. Insertion of a SCTE 35 message typically results in a segment break, in
 * addition to the regular cadence of breaks. The segment breaks appear in video outputs, audio
 * outputs, and captions outputs (if any). ALL_OUTPUT_GROUPS: Default. Insert the segment break in
 * in all output groups that have segmented outputs. This is the legacy behavior.
 * SCTE35_ENABLED_OUTPUT_GROUPS: Insert the segment break only in output groups that have SCTE 35
 * passthrough enabled. This is the recommended value, b
 */
export const Scte35SegmentationScope = {
  AllOutputGroups: "ALL_OUTPUT_GROUPS",
  Scte35EnabledOutputGroups: "SCTE35_ENABLED_OUTPUT_GROUPS",
} as const;
export type Scte35SegmentationScope =
  | (typeof Scte35SegmentationScope)[keyof typeof Scte35SegmentationScope]
  | (string & {});

export const scte35SegmentationScopeSchema: EnumSchema<Scte35SegmentationScope> =
  s.enumOf<Scte35SegmentationScope>(Scte35SegmentationScope);
