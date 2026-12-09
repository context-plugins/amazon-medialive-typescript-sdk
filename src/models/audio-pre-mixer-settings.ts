import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioNormalizationSettingsSchema,
  type AudioNormalizationSettings,
} from "./audio-normalization-settings.js";
import { remixSettingsSchema, type RemixSettings } from "./remix-settings.js";

export type AudioPreMixerSettings = {
  audioNormalizationSettings?: AudioNormalizationSettings;
  /**
   * Number of audio channels. If specified, the audio will be remixed to match this channel count.
   * Ignored if remixSettings is specified.
   */
  channels?: number;
  /** Gain adjustment in dB to apply. Range: -60 to +60 dB */
  gainDb?: number;
  remixSettings?: RemixSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioPreMixerSettingsSchema: Schema<AudioPreMixerSettings> = s.object<AudioPreMixerSettings>(
  {
    audioNormalizationSettings: s.optional(s.lazy(() => audioNormalizationSettingsSchema)),
    channels: s.optional(s.int()),
    gainDb: s.optional(s.float64()),
    remixSettings: s.optional(s.lazy(() => remixSettingsSchema)),
    _keysMap: {
      audioNormalizationSettings: "AudioNormalizationSettings",
      channels: "Channels",
      gainDb: "GainDb",
      remixSettings: "RemixSettings",
    },
  },
  { additionalProperties: s.json() },
);
