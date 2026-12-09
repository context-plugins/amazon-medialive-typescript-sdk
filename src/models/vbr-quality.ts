import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** VBR Quality Level - Only used if rateControlMode is VBR. */
export const VbrQuality = {
  High: "HIGH",
  Low: "LOW",
  MediumHigh: "MEDIUM_HIGH",
  MediumLow: "MEDIUM_LOW",
} as const;
export type VbrQuality = (typeof VbrQuality)[keyof typeof VbrQuality] | (string & {});

export const vbrQualitySchema: EnumSchema<VbrQuality> = s.enumOf<VbrQuality>(VbrQuality);
