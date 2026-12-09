import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a stereo
 * pair. The Audio Type field (audioType) will be set to 3, which signals to downstream systems that
 * this stream contains "broadcaster mixed AD". Note that the input received by the encoder must
 * contain pre-mixed audio; the encoder does not perform the mixing. The values in audioTypeControl
 * and audioType (in AudioDescription) are ignored when set to broadcasterMixedAd. Leave set to
 * "normal" when input does not contain pre-mixed audio + AD.
 */
export const InputType = {
  BroadcasterMixedAd: "BROADCASTER_MIXED_AD",
  Normal: "NORMAL",
} as const;
export type InputType = (typeof InputType)[keyof typeof InputType] | (string & {});

export const inputTypeSchema: EnumSchema<InputType> = s.enumOf<InputType>(InputType);
