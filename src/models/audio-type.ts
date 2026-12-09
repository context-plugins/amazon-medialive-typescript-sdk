import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only if audioTypeControl is useConfigured. The values for audioType are defined in
 * ISO-IEC 13818-1.
 */
export const AudioType = {
  CleanEffects: "CLEAN_EFFECTS",
  HearingImpaired: "HEARING_IMPAIRED",
  Undefined: "UNDEFINED",
  VisualImpairedCommentary: "VISUAL_IMPAIRED_COMMENTARY",
} as const;
export type AudioType = (typeof AudioType)[keyof typeof AudioType] | (string & {});

export const audioTypeSchema: EnumSchema<AudioType> = s.enumOf<AudioType>(AudioType);
