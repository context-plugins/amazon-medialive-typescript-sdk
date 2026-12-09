import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables adaptive quantization (AQ), which is a technique MediaLive can apply to video
 * on a frame-by-frame basis to produce more compression without losing quality. There are three
 * types of adaptive quantization: spatial, temporal, and flicker. Flicker is the only type that you
 * can customize. We recommend that you set the field to Auto. For more information about all the
 * options, see the topic about video adaptive quantization in the MediaLive user guide.
 */
export const AdaptiveQuantizationH265Settings = {
  Auto: "AUTO",
  High: "HIGH",
  Higher: "HIGHER",
  Low: "LOW",
  Max: "MAX",
  Medium: "MEDIUM",
  Off: "OFF",
} as const;
export type AdaptiveQuantizationH265Settings =
  | (typeof AdaptiveQuantizationH265Settings)[keyof typeof AdaptiveQuantizationH265Settings]
  | (string & {});

export const adaptiveQuantizationH265SettingsSchema: EnumSchema<AdaptiveQuantizationH265Settings> =
  s.enumOf<AdaptiveQuantizationH265Settings>(AdaptiveQuantizationH265Settings);
