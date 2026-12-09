import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random Access
 * Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current timecode in
 * the private data bytes. psiSegstart inserts PAT and PMT tables at the start of segments. ebp adds
 * Encoder Boundary Point information to the adaptation field as per OpenCable specification
 * OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the adaptation field
 * using a legacy proprietary format.
 */
export const SegmentationMarkers = {
  Ebp: "EBP",
  EbpLegacy: "EBP_LEGACY",
  None: "NONE",
  PsiSegstart: "PSI_SEGSTART",
  RaiAdapt: "RAI_ADAPT",
  RaiSegstart: "RAI_SEGSTART",
} as const;
export type SegmentationMarkers =
  | (typeof SegmentationMarkers)[keyof typeof SegmentationMarkers]
  | (string & {});

export const segmentationMarkersSchema: EnumSchema<SegmentationMarkers> =
  s.enumOf<SegmentationMarkers>(SegmentationMarkers);
