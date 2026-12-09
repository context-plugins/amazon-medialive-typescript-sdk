import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nielsenWatermarksSettingsSchema,
  type NielsenWatermarksSettings,
} from "./nielsen-watermarks-settings.js";

export type AudioWatermarkSettings = {
  nielsenWatermarksSettings?: NielsenWatermarksSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioWatermarkSettingsSchema: Schema<AudioWatermarkSettings> = s.object<AudioWatermarkSettings>(
  {
    nielsenWatermarksSettings: s.optional(s.lazy(() => nielsenWatermarksSettingsSchema)),
    _keysMap: {
      nielsenWatermarksSettings: "NielsenWatermarksSettings",
    },
  },
  { additionalProperties: s.json() },
);
