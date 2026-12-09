import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aacSettingsSchema, type AacSettings } from "./aac-settings.js";
import { ac3SettingsSchema, type Ac3Settings } from "./ac3-settings.js";
import { eac3AtmosSettingsSchema, type Eac3AtmosSettings } from "./eac3-atmos-settings.js";
import { eac3SettingsSchema, type Eac3Settings } from "./eac3-settings.js";
import { mp2SettingsSchema, type Mp2Settings } from "./mp2-settings.js";
import { wavSettingsSchema, type WavSettings } from "./wav-settings.js";

export type AudioCodecSettings = {
  aacSettings?: AacSettings;
  ac3Settings?: Ac3Settings;
  eac3AtmosSettings?: Eac3AtmosSettings;
  eac3Settings?: Eac3Settings;
  mp2Settings?: Mp2Settings;
  passThroughSettings?: Record<string, unknown>;
  wavSettings?: WavSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioCodecSettingsSchema: Schema<AudioCodecSettings> = s.object<AudioCodecSettings>(
  {
    aacSettings: s.optional(s.lazy(() => aacSettingsSchema)),
    ac3Settings: s.optional(s.lazy(() => ac3SettingsSchema)),
    eac3AtmosSettings: s.optional(s.lazy(() => eac3AtmosSettingsSchema)),
    eac3Settings: s.optional(s.lazy(() => eac3SettingsSchema)),
    mp2Settings: s.optional(s.lazy(() => mp2SettingsSchema)),
    passThroughSettings: s.optional(s.record(s.string(), s.unknown())),
    wavSettings: s.optional(s.lazy(() => wavSettingsSchema)),
    _keysMap: {
      aacSettings: "AacSettings",
      ac3Settings: "Ac3Settings",
      eac3AtmosSettings: "Eac3AtmosSettings",
      eac3Settings: "Eac3Settings",
      mp2Settings: "Mp2Settings",
      passThroughSettings: "PassThroughSettings",
      wavSettings: "WavSettings",
    },
  },
  { additionalProperties: s.json() },
);
