import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables the bandwidth reduction filter. The filter strengths range from 1 to 4. We recommend that
 * you always enable this filter and use AUTO, to let MediaLive apply the optimum filtering for the
 * context.
 */
export const StrengthBandwidthReductionFilterSettings = {
  Auto: "AUTO",
  Strength1: "STRENGTH_1",
  Strength2: "STRENGTH_2",
  Strength3: "STRENGTH_3",
  Strength4: "STRENGTH_4",
} as const;
export type StrengthBandwidthReductionFilterSettings =
  | (typeof StrengthBandwidthReductionFilterSettings)[keyof typeof StrengthBandwidthReductionFilterSettings]
  | (string & {});

export const strengthBandwidthReductionFilterSettingsSchema: EnumSchema<StrengthBandwidthReductionFilterSettings> =
  s.enumOf<StrengthBandwidthReductionFilterSettings>(StrengthBandwidthReductionFilterSettings);
