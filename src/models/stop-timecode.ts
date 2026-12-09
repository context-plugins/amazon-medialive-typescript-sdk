import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastFrameClippingBehaviorSchema,
  type LastFrameClippingBehavior,
} from "./last-frame-clipping-behavior.js";

export type StopTimecode = {
  /**
   * If you specify a StopTimecode in an input (in order to clip the file), you can specify if you
   * want the clip to exclude (the default) or include the frame specified by the timecode.
   */
  lastFrameClippingBehavior?: LastFrameClippingBehavior;
  /**
   * The timecode for the frame where you want to stop the clip. Optional; if not specified, the
   * clip continues to the end of the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.
   */
  timecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopTimecodeSchema: Schema<StopTimecode> = s.object<StopTimecode>(
  {
    lastFrameClippingBehavior: s.optional(s.lazy(() => lastFrameClippingBehaviorSchema)),
    timecode: s.optional(s.string()),
    _keysMap: {
      lastFrameClippingBehavior: "LastFrameClippingBehavior",
      timecode: "Timecode",
    },
  },
  { additionalProperties: s.json() },
);
