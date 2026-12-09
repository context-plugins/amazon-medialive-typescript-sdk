import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthReductionFilterSettingsSchema,
  type BandwidthReductionFilterSettings,
} from "./bandwidth-reduction-filter-settings.js";
import {
  perceptualFilterSettingsSchema,
  type PerceptualFilterSettings,
} from "./perceptual-filter-settings.js";
import { temporalFilterSettingsSchema, type TemporalFilterSettings } from "./temporal-filter-settings.js";

export type H265FilterSettings = {
  temporalFilterSettings?: TemporalFilterSettings;
  bandwidthReductionFilterSettings?: BandwidthReductionFilterSettings;
  autoFilterSettings?: Record<string, unknown>;
  noneFilterSettings?: Record<string, unknown>;
  perceptualFilterSettings?: PerceptualFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h265FilterSettingsSchema: Schema<H265FilterSettings> = s.object<H265FilterSettings>(
  {
    temporalFilterSettings: s.optional(s.lazy(() => temporalFilterSettingsSchema)),
    bandwidthReductionFilterSettings: s.optional(s.lazy(() => bandwidthReductionFilterSettingsSchema)),
    autoFilterSettings: s.optional(s.record(s.string(), s.unknown())),
    noneFilterSettings: s.optional(s.record(s.string(), s.unknown())),
    perceptualFilterSettings: s.optional(s.lazy(() => perceptualFilterSettingsSchema)),
    _keysMap: {
      temporalFilterSettings: "TemporalFilterSettings",
      bandwidthReductionFilterSettings: "BandwidthReductionFilterSettings",
      autoFilterSettings: "AutoFilterSettings",
      noneFilterSettings: "NoneFilterSettings",
      perceptualFilterSettings: "PerceptualFilterSettings",
    },
  },
  { additionalProperties: s.json() },
);
