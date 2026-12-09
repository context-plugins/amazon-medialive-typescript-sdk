import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioOnlyHlsSettingsSchema, type AudioOnlyHlsSettings } from "./audio-only-hls-settings.js";
import { fmp4HlsSettingsSchema, type Fmp4HlsSettings } from "./fmp4-hls-settings.js";
import { standardHlsSettingsSchema, type StandardHlsSettings } from "./standard-hls-settings.js";

export type HlsSettings = {
  audioOnlyHlsSettings?: AudioOnlyHlsSettings;
  fmp4HlsSettings?: Fmp4HlsSettings;
  frameCaptureHlsSettings?: Record<string, unknown>;
  standardHlsSettings?: StandardHlsSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsSettingsSchema: Schema<HlsSettings> = s.object<HlsSettings>(
  {
    audioOnlyHlsSettings: s.optional(s.lazy(() => audioOnlyHlsSettingsSchema)),
    fmp4HlsSettings: s.optional(s.lazy(() => fmp4HlsSettingsSchema)),
    frameCaptureHlsSettings: s.optional(s.record(s.string(), s.unknown())),
    standardHlsSettings: s.optional(s.lazy(() => standardHlsSettingsSchema)),
    _keysMap: {
      audioOnlyHlsSettings: "AudioOnlyHlsSettings",
      fmp4HlsSettings: "Fmp4HlsSettings",
      frameCaptureHlsSettings: "FrameCaptureHlsSettings",
      standardHlsSettings: "StandardHlsSettings",
    },
  },
  { additionalProperties: s.json() },
);
