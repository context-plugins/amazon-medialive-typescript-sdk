import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileInputDeviceUhdAudioChannelPairConfigSchema,
  type ProfileInputDeviceUhdAudioChannelPairConfig,
} from "./profile-input-device-uhd-audio-channel-pair-config.js";

export type InputDeviceUhdAudioChannelPairConfig = {
  /** The ID for one audio pair configuration, a value from 1 to 8. */
  id?: number;
  /**
   * The profile for one audio pair configuration. This property describes one audio configuration
   * in the format (rate control algorithm)-(codec)_(quality)-(bitrate in bytes). For example,
   * CBR-AAC_HQ-192000. Or DISABLED, in which case the device won't produce audio for this pair.
   */
  profile?: ProfileInputDeviceUhdAudioChannelPairConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceUhdAudioChannelPairConfigSchema: Schema<InputDeviceUhdAudioChannelPairConfig> =
  s.object<InputDeviceUhdAudioChannelPairConfig>(
    {
      id: s.optional(s.int()),
      profile: s.optional(s.lazy(() => profileInputDeviceUhdAudioChannelPairConfigSchema)),
      _keysMap: {
        id: "Id",
        profile: "Profile",
      },
    },
    { additionalProperties: s.json() },
  );
