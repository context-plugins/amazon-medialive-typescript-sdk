import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to PASSTHROUGH to enable ID3 metadata insertion. To include metadata, you configure other
 * parameters in the output group or individual outputs, or you add an ID3 action to the channel
 * schedule.
 */
export const TimedMetadataBehaviorVariantKoncac = {
  NoPassthrough: "NO_PASSTHROUGH",
  Passthrough: "PASSTHROUGH",
} as const;
export type TimedMetadataBehaviorVariantKoncac =
  | (typeof TimedMetadataBehaviorVariantKoncac)[keyof typeof TimedMetadataBehaviorVariantKoncac]
  | (string & {});

export const timedMetadataBehaviorVariantKoncacSchema: EnumSchema<TimedMetadataBehaviorVariantKoncac> =
  s.enumOf<TimedMetadataBehaviorVariantKoncac>(TimedMetadataBehaviorVariantKoncac);
