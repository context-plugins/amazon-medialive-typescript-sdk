import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:
 * INITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output
 * timecode, then incremented by the EXTINF duration of each encoded segment. SYSTEM_CLOCK: The PDT
 * clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF duration
 * of each encoded segment. If the PDT clock diverges from the wall clock by more than 500ms, it is
 * resynchronized to the wall clock.
 */
export const ProgramDateTimeClock = {
  InitializeFromOutputTimecode: "INITIALIZE_FROM_OUTPUT_TIMECODE",
  SystemClock: "SYSTEM_CLOCK",
} as const;
export type ProgramDateTimeClock =
  | (typeof ProgramDateTimeClock)[keyof typeof ProgramDateTimeClock]
  | (string & {});

export const programDateTimeClockSchema: EnumSchema<ProgramDateTimeClock> =
  s.enumOf<ProgramDateTimeClock>(ProgramDateTimeClock);
