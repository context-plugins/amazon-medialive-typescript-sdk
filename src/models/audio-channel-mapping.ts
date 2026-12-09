import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputChannelLevelSchema, type InputChannelLevel } from "./input-channel-level.js";

export type AudioChannelMapping = {
  /**
   * Indices and gain values for each input channel that should be remixed into this output channel.
   */
  inputChannelLevels: InputChannelLevel[];
  /** The index of the output channel being produced. */
  outputChannel: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioChannelMappingSchema: Schema<AudioChannelMapping> = s.object<AudioChannelMapping>(
  {
    inputChannelLevels: s.array(s.lazy(() => inputChannelLevelSchema)),
    outputChannel: s.int(),
    _keysMap: {
      inputChannelLevels: "InputChannelLevels",
      outputChannel: "OutputChannel",
    },
  },
  { additionalProperties: s.json() },
);
