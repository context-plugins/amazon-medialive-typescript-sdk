import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioPreMixerSettingsSchema, type AudioPreMixerSettings } from "./audio-pre-mixer-settings.js";

export type AudioTrack = {
  /** 1-based integer value that maps to a specific audio track */
  track: number;
  premixSettings?: AudioPreMixerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioTrackSchema: Schema<AudioTrack> = s.object<AudioTrack>(
  {
    track: s.int(),
    premixSettings: s.optional(s.lazy(() => audioPreMixerSettingsSchema)),
    _keysMap: {
      track: "Track",
      premixSettings: "PremixSettings",
    },
  },
  { additionalProperties: s.json() },
);
