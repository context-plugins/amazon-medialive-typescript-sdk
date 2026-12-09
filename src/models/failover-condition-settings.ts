import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioSilenceFailoverSettingsSchema,
  type AudioSilenceFailoverSettings,
} from "./audio-silence-failover-settings.js";
import {
  inputLossFailoverSettingsSchema,
  type InputLossFailoverSettings,
} from "./input-loss-failover-settings.js";
import {
  videoBlackFailoverSettingsSchema,
  type VideoBlackFailoverSettings,
} from "./video-black-failover-settings.js";

export type FailoverConditionSettings = {
  audioSilenceSettings?: AudioSilenceFailoverSettings;
  inputLossSettings?: InputLossFailoverSettings;
  videoBlackSettings?: VideoBlackFailoverSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverConditionSettingsSchema: Schema<FailoverConditionSettings> =
  s.object<FailoverConditionSettings>(
    {
      audioSilenceSettings: s.optional(s.lazy(() => audioSilenceFailoverSettingsSchema)),
      inputLossSettings: s.optional(s.lazy(() => inputLossFailoverSettingsSchema)),
      videoBlackSettings: s.optional(s.lazy(() => videoBlackFailoverSettingsSchema)),
      _keysMap: {
        audioSilenceSettings: "AudioSilenceSettings",
        inputLossSettings: "InputLossSettings",
        videoBlackSettings: "VideoBlackSettings",
      },
    },
    { additionalProperties: s.json() },
  );
