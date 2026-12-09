import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only) */
export const SpecialFeature = {
  AdvancedAudio: "ADVANCED_AUDIO",
  AudioNormalization: "AUDIO_NORMALIZATION",
  Mghd: "MGHD",
  Mguhd: "MGUHD",
} as const;
export type SpecialFeature = (typeof SpecialFeature)[keyof typeof SpecialFeature] | (string & {});

export const specialFeatureSchema: EnumSchema<SpecialFeature> = s.enumOf<SpecialFeature>(SpecialFeature);
