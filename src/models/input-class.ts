import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also
 * STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source
 * will be ingested; the second source will always be ignored, even if the first source fails.
 * SINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also
 * SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid
 * because the channel requires two sources in the input.
 */
export const InputClass = {
  Standard: "STANDARD",
  SinglePipeline: "SINGLE_PIPELINE",
} as const;
export type InputClass = (typeof InputClass)[keyof typeof InputClass] | (string & {});

export const inputClassSchema: EnumSchema<InputClass> = s.enumOf<InputClass>(InputClass);
