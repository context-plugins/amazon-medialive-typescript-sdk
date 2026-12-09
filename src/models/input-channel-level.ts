import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputChannelLevel = {
  /**
   * Remixing value. Units are in dB and acceptable values are within the range from -60 (mute) and
   * 6 dB.
   */
  gain: number;
  /** The index of the input channel used as a source. */
  inputChannel: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputChannelLevelSchema: Schema<InputChannelLevel> = s.object<InputChannelLevel>(
  {
    gain: s.int(),
    inputChannel: s.int(),
    _keysMap: {
      gain: "Gain",
      inputChannel: "InputChannel",
    },
  },
  { additionalProperties: s.json() },
);
