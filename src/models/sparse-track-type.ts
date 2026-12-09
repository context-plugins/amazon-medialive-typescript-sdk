import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies the type of data to place in the sparse track: - SCTE35: Insert SCTE-35 messages from
 * the source content. With each message, insert an IDR frame to start a new segment. -
 * SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each message,
 * insert an IDR frame but don't start a new segment. - NONE: Don't generate a sparse track for any
 * outputs in this output group.
 */
export const SparseTrackType = {
  None: "NONE",
  Scte35: "SCTE_35",
  Scte35WithoutSegmentation: "SCTE_35_WITHOUT_SEGMENTATION",
} as const;
export type SparseTrackType = (typeof SparseTrackType)[keyof typeof SparseTrackType] | (string & {});

export const sparseTrackTypeSchema: EnumSchema<SparseTrackType> = s.enumOf<SparseTrackType>(SparseTrackType);
