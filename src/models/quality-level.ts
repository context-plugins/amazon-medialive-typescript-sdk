import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to
 * run the channel). - ENHANCED_QUALITY: Produces a slightly better video quality without an
 * increase in the bitrate. Has an effect only when the Rate control mode is QVBR or CBR. If this
 * channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY. - STANDARD_QUALITY:
 * Valid for any Rate control mode.
 */
export const QualityLevel = {
  EnhancedQuality: "ENHANCED_QUALITY",
  StandardQuality: "STANDARD_QUALITY",
} as const;
export type QualityLevel = (typeof QualityLevel)[keyof typeof QualityLevel] | (string & {});

export const qualityLevelSchema: EnumSchema<QualityLevel> = s.enumOf<QualityLevel>(QualityLevel);
