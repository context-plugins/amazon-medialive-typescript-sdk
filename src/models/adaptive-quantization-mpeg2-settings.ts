import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and
 * set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this field,
 * MediaLive allows intra-frame quantizers to vary, which might improve visual quality.
 */
export const AdaptiveQuantizationMpeg2Settings = {
  Auto: "AUTO",
  High: "HIGH",
  Low: "LOW",
  Medium: "MEDIUM",
  Off: "OFF",
} as const;
export type AdaptiveQuantizationMpeg2Settings =
  | (typeof AdaptiveQuantizationMpeg2Settings)[keyof typeof AdaptiveQuantizationMpeg2Settings]
  | (string & {});

export const adaptiveQuantizationMpeg2SettingsSchema: EnumSchema<AdaptiveQuantizationMpeg2Settings> =
  s.enumOf<AdaptiveQuantizationMpeg2Settings>(AdaptiveQuantizationMpeg2Settings);
