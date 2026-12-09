import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how audio type is determined. followInput: If the input contains an ISO 639 audioType,
 * then that value is passed through to the output. If the input contains no ISO 639 audioType, the
 * value in Audio Type is included in the output. useConfigured: The value in Audio Type is included
 * in the output. Note that this field and audioType are both ignored if inputType is
 * broadcasterMixedAd.
 */
export const AudioTypeControl = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type AudioTypeControl = (typeof AudioTypeControl)[keyof typeof AudioTypeControl] | (string & {});

export const audioTypeControlSchema: EnumSchema<AudioTypeControl> =
  s.enumOf<AudioTypeControl>(AudioTypeControl);
