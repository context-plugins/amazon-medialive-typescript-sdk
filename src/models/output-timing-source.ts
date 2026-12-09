import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the rate of frames emitted by the Live encoder should be paced by its system
 * clock (which optionally may be locked to another source via NTP) or should be locked to the clock
 * of the source that is providing the input stream.
 */
export const OutputTimingSource = {
  InputClock: "INPUT_CLOCK",
  SystemClock: "SYSTEM_CLOCK",
} as const;
export type OutputTimingSource = (typeof OutputTimingSource)[keyof typeof OutputTimingSource] | (string & {});

export const outputTimingSourceSchema: EnumSchema<OutputTimingSource> =
  s.enumOf<OutputTimingSource>(OutputTimingSource);
