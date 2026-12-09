import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you enable this filter, the results are the following: - If the source content is noisy (it
 * contains excessive digital artifacts), the filter cleans up the source. - If the source content
 * is already clean, the filter tends to decrease the bitrate, especially when the rate control mode
 * is QVBR.
 */
export const PostFilterSharpeningTemporalFilterSettings = {
  Auto: "AUTO",
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PostFilterSharpeningTemporalFilterSettings =
  | (typeof PostFilterSharpeningTemporalFilterSettings)[keyof typeof PostFilterSharpeningTemporalFilterSettings]
  | (string & {});

export const postFilterSharpeningTemporalFilterSettingsSchema: EnumSchema<PostFilterSharpeningTemporalFilterSettings> =
  s.enumOf<PostFilterSharpeningTemporalFilterSettings>(PostFilterSharpeningTemporalFilterSettings);
