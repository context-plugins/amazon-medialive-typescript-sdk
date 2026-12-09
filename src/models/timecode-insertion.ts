import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls how MediaLive inserts timecodes into the video output encode. DISABLED: Do not insert
 * timecodes. METADATA_OBU: Include timecodes. MediaLive inserts timecode metadata based on the
 * timecode from the source specified in the Timecode Config property. The timecode metadata is a
 * metadata OBU (Open Bitstream Unit) of type METADATA_TYPE_TIMECODE, in accordance with
 * https://aomediacodec.github.io/av1-spec/#metadata-timecode-syntax.
 */
export const TimecodeInsertion = {
  Disabled: "DISABLED",
  MetadataObu: "METADATA_OBU",
} as const;
export type TimecodeInsertion = (typeof TimecodeInsertion)[keyof typeof TimecodeInsertion] | (string & {});

export const timecodeInsertionSchema: EnumSchema<TimecodeInsertion> =
  s.enumOf<TimecodeInsertion>(TimecodeInsertion);
