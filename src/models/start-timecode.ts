import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartTimecode = {
  /**
   * The timecode for the frame where you want to start the clip. Optional; if not specified, the
   * clip starts at first frame in the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.
   */
  timecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTimecodeSchema: Schema<StartTimecode> = s.object<StartTimecode>(
  {
    timecode: s.optional(s.string()),
    _keysMap: {
      timecode: "Timecode",
    },
  },
  { additionalProperties: s.json() },
);
