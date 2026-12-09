import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { temporalFilterSettingsSchema, type TemporalFilterSettings } from "./temporal-filter-settings.js";

export type Mpeg2FilterSettings = {
  temporalFilterSettings?: TemporalFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mpeg2FilterSettingsSchema: Schema<Mpeg2FilterSettings> = s.object<Mpeg2FilterSettings>(
  {
    temporalFilterSettings: s.optional(s.lazy(() => temporalFilterSettingsSchema)),
    _keysMap: {
      temporalFilterSettings: "TemporalFilterSettings",
    },
  },
  { additionalProperties: s.json() },
);
