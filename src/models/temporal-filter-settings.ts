import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  postFilterSharpeningTemporalFilterSettingsSchema,
  type PostFilterSharpeningTemporalFilterSettings,
} from "./post-filter-sharpening-temporal-filter-settings.js";
import {
  strengthTemporalFilterSettingsSchema,
  type StrengthTemporalFilterSettings,
} from "./strength-temporal-filter-settings.js";

export type TemporalFilterSettings = {
  /**
   * If you enable this filter, the results are the following: - If the source content is noisy (it
   * contains excessive digital artifacts), the filter cleans up the source. - If the source content
   * is already clean, the filter tends to decrease the bitrate, especially when the rate control
   * mode is QVBR.
   */
  postFilterSharpening?: PostFilterSharpeningTemporalFilterSettings;
  /**
   * Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out
   * good information, resulting in an image that is overly soft.
   */
  strength?: StrengthTemporalFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const temporalFilterSettingsSchema: Schema<TemporalFilterSettings> = s.object<TemporalFilterSettings>(
  {
    postFilterSharpening: s.optional(s.lazy(() => postFilterSharpeningTemporalFilterSettingsSchema)),
    strength: s.optional(s.lazy(() => strengthTemporalFilterSettingsSchema)),
    _keysMap: {
      postFilterSharpening: "PostFilterSharpening",
      strength: "Strength",
    },
  },
  { additionalProperties: s.json() },
);
