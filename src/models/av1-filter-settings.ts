import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  perceptualFilterSettingsSchema,
  type PerceptualFilterSettings,
} from "./perceptual-filter-settings.js";

export type Av1FilterSettings = {
  autoFilterSettings?: Record<string, unknown>;
  noneFilterSettings?: Record<string, unknown>;
  perceptualFilterSettings?: PerceptualFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const av1FilterSettingsSchema: Schema<Av1FilterSettings> = s.object<Av1FilterSettings>(
  {
    autoFilterSettings: s.optional(s.record(s.string(), s.unknown())),
    noneFilterSettings: s.optional(s.record(s.string(), s.unknown())),
    perceptualFilterSettings: s.optional(s.lazy(() => perceptualFilterSettingsSchema)),
    _keysMap: {
      autoFilterSettings: "AutoFilterSettings",
      noneFilterSettings: "NoneFilterSettings",
      perceptualFilterSettings: "PerceptualFilterSettings",
    },
  },
  { additionalProperties: s.json() },
);
