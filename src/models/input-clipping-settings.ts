import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputTimecodeSourceSchema, type InputTimecodeSource } from "./input-timecode-source.js";
import { startTimecodeSchema, type StartTimecode } from "./start-timecode.js";
import { stopTimecodeSchema, type StopTimecode } from "./stop-timecode.js";

export type InputClippingSettings = {
  /** The source of the timecodes in the source being clipped. */
  inputTimecodeSource: InputTimecodeSource;
  startTimecode?: StartTimecode;
  stopTimecode?: StopTimecode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputClippingSettingsSchema: Schema<InputClippingSettings> = s.object<InputClippingSettings>(
  {
    inputTimecodeSource: inputTimecodeSourceSchema,
    startTimecode: s.optional(s.lazy(() => startTimecodeSchema)),
    stopTimecode: s.optional(s.lazy(() => stopTimecodeSchema)),
    _keysMap: {
      inputTimecodeSource: "InputTimecodeSource",
      startTimecode: "StartTimecode",
      stopTimecode: "StopTimecode",
    },
  },
  { additionalProperties: s.json() },
);
