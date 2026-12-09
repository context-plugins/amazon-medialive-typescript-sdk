import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how MediaLive inserts timecodes in the output video. For detailed information about
 * setting up the input and the output for a timecode, see the section on \"MediaLive Features -
 * Timecode configuration\" in the MediaLive User Guide. DISABLED: do not include timecodes.
 * GOP_TIMECODE: Include timecode metadata in the GOP header.
 */
export const TimecodeInsertionMpeg2Settings = {
  Disabled: "DISABLED",
  GopTimecode: "GOP_TIMECODE",
} as const;
export type TimecodeInsertionMpeg2Settings =
  | (typeof TimecodeInsertionMpeg2Settings)[keyof typeof TimecodeInsertionMpeg2Settings]
  | (string & {});

export const timecodeInsertionMpeg2SettingsSchema: EnumSchema<TimecodeInsertionMpeg2Settings> =
  s.enumOf<TimecodeInsertionMpeg2Settings>(TimecodeInsertionMpeg2Settings);
