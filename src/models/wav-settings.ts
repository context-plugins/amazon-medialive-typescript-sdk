import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codingModeWavSettingsSchema, type CodingModeWavSettings } from "./coding-mode-wav-settings.js";

export type WavSettings = {
  /** Bits per sample. */
  bitDepth?: number;
  /**
   * The audio coding mode for the WAV audio. The mode determines the number of channels in the
   * audio.
   */
  codingMode?: CodingModeWavSettings;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wavSettingsSchema: Schema<WavSettings> = s.object<WavSettings>(
  {
    bitDepth: s.optional(s.float64()),
    codingMode: s.optional(s.lazy(() => codingModeWavSettingsSchema)),
    sampleRate: s.optional(s.float64()),
    _keysMap: {
      bitDepth: "BitDepth",
      codingMode: "CodingMode",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
