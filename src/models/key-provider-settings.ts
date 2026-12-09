import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staticKeySettingsSchema, type StaticKeySettings } from "./static-key-settings.js";

export type KeyProviderSettings = {
  staticKeySettings?: StaticKeySettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyProviderSettingsSchema: Schema<KeyProviderSettings> = s.object<KeyProviderSettings>(
  {
    staticKeySettings: s.optional(s.lazy(() => staticKeySettingsSchema)),
    _keysMap: {
      staticKeySettings: "StaticKeySettings",
    },
  },
  { additionalProperties: s.json() },
);
