import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";

export type StaticKeySettings = {
  keyProviderServer?: InputLocation;
  /** Static key value as a 32 character hexadecimal string. */
  staticKeyValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticKeySettingsSchema: Schema<StaticKeySettings> = s.object<StaticKeySettings>(
  {
    keyProviderServer: s.optional(s.lazy(() => inputLocationSchema)),
    staticKeyValue: s.string(),
    _keysMap: {
      keyProviderServer: "KeyProviderServer",
      staticKeyValue: "StaticKeyValue",
    },
  },
  { additionalProperties: s.json() },
);
