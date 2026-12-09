import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables adaptive quantization (AQ), which is a technique MediaLive can apply to video
 * on a frame-by-frame basis to produce more compression without losing quality. There are three
 * types of adaptive quantization: spatial, temporal, and flicker. We recommend that you set the
 * field to Auto. For more information about all the options, see the topic about video adaptive
 * quantization in the MediaLive user guide.
 */
export const AdaptiveQuantization = {
  Auto: "AUTO",
  High: "HIGH",
  Higher: "HIGHER",
  Low: "LOW",
  Max: "MAX",
  Medium: "MEDIUM",
  Off: "OFF",
} as const;
export type AdaptiveQuantization =
  | (typeof AdaptiveQuantization)[keyof typeof AdaptiveQuantization]
  | (string & {});

export const adaptiveQuantizationSchema: EnumSchema<AdaptiveQuantization> =
  s.enumOf<AdaptiveQuantization>(AdaptiveQuantization);
