import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The audio coding mode for the WAV audio. The mode determines the number of channels in the audio.
 */
export const CodingModeWavSettings = {
  CodingMode10: "CODING_MODE_1_0",
  CodingMode20: "CODING_MODE_2_0",
  CodingMode40: "CODING_MODE_4_0",
  CodingMode80: "CODING_MODE_8_0",
} as const;
export type CodingModeWavSettings =
  | (typeof CodingModeWavSettings)[keyof typeof CodingModeWavSettings]
  | (string & {});

export const codingModeWavSettingsSchema: EnumSchema<CodingModeWavSettings> =
  s.enumOf<CodingModeWavSettings>(CodingModeWavSettings);
