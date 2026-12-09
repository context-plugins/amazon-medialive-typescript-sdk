import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to correctAudio the output audio is corrected using the chosen algorithm. If set to
 * measureOnly, the audio will be measured but not adjusted.
 */
export const AlgorithmControl = {
  CorrectAudio: "CORRECT_AUDIO",
} as const;
export type AlgorithmControl = (typeof AlgorithmControl)[keyof typeof AlgorithmControl] | (string & {});

export const algorithmControlSchema: EnumSchema<AlgorithmControl> =
  s.enumOf<AlgorithmControl>(AlgorithmControl);
