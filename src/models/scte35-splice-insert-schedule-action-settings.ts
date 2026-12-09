import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scte35SpliceInsertScheduleActionSettings = {
  /**
   * Optional, the duration for the splice_insert, in 90 KHz ticks. To convert seconds to ticks,
   * multiple the seconds by 90,000. If you enter a duration, there is an expectation that the
   * downstream system can read the duration and cue in at that time. If you do not enter a
   * duration, the splice_insert will continue indefinitely and there is an expectation that you
   * will enter a return_to_network to end the splice_insert at the appropriate time.
   */
  duration?: number;
  /** The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35. */
  spliceEventId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35SpliceInsertScheduleActionSettingsSchema: Schema<Scte35SpliceInsertScheduleActionSettings> =
  s.object<Scte35SpliceInsertScheduleActionSettings>(
    {
      duration: s.optional(s.int()),
      spliceEventId: s.int(),
      _keysMap: {
        duration: "Duration",
        spliceEventId: "SpliceEventId",
      },
    },
    { additionalProperties: s.json() },
  );
