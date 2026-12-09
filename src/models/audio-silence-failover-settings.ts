import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioSilenceFailoverSettings = {
  /**
   * The name of the audio selector in the input that MediaLive should monitor to detect silence.
   * Select your most important rendition. If you didn't create an audio selector in this input,
   * leave blank.
   */
  audioSelectorName: string;
  /**
   * The amount of time (in milliseconds) that the active input must be silent before automatic
   * input failover occurs. Silence is defined as audio loss or audio quieter than -50 dBFS.
   */
  audioSilenceThresholdMsec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSilenceFailoverSettingsSchema: Schema<AudioSilenceFailoverSettings> =
  s.object<AudioSilenceFailoverSettings>(
    {
      audioSelectorName: s.string(),
      audioSilenceThresholdMsec: s.optional(s.int()),
      _keysMap: {
        audioSelectorName: "AudioSelectorName",
        audioSilenceThresholdMsec: "AudioSilenceThresholdMsec",
      },
    },
    { additionalProperties: s.json() },
  );
