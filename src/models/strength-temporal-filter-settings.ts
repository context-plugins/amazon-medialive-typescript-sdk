import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out
 * good information, resulting in an image that is overly soft.
 */
export const StrengthTemporalFilterSettings = {
  Auto: "AUTO",
  Strength1: "STRENGTH_1",
  Strength2: "STRENGTH_2",
  Strength3: "STRENGTH_3",
  Strength4: "STRENGTH_4",
  Strength5: "STRENGTH_5",
  Strength6: "STRENGTH_6",
  Strength7: "STRENGTH_7",
  Strength8: "STRENGTH_8",
  Strength9: "STRENGTH_9",
  Strength10: "STRENGTH_10",
  Strength11: "STRENGTH_11",
  Strength12: "STRENGTH_12",
  Strength13: "STRENGTH_13",
  Strength14: "STRENGTH_14",
  Strength15: "STRENGTH_15",
  Strength16: "STRENGTH_16",
} as const;
export type StrengthTemporalFilterSettings =
  | (typeof StrengthTemporalFilterSettings)[keyof typeof StrengthTemporalFilterSettings]
  | (string & {});

export const strengthTemporalFilterSettingsSchema: EnumSchema<StrengthTemporalFilterSettings> =
  s.enumOf<StrengthTemporalFilterSettings>(StrengthTemporalFilterSettings);
