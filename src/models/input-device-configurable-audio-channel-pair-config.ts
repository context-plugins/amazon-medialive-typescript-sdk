import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileInputDeviceConfigurableAudioChannelPairConfigSchema,
  type ProfileInputDeviceConfigurableAudioChannelPairConfig,
} from "./profile-input-device-configurable-audio-channel-pair-config.js";

export type InputDeviceConfigurableAudioChannelPairConfig = {
  /** The ID for one audio pair configuration, a value from 1 to 8. */
  id?: number;
  /**
   * The profile to set for one audio pair configuration. Choose an enumeration value. Each value
   * describes one audio configuration using the format (rate control
   * algorithm)-(codec)_(quality)-(bitrate in bytes). For example, CBR-AAC_HQ-192000. Or choose
   * DISABLED, in which case the device won't produce audio for this pair.
   */
  profile?: ProfileInputDeviceConfigurableAudioChannelPairConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceConfigurableAudioChannelPairConfigSchema: Schema<InputDeviceConfigurableAudioChannelPairConfig> =
  s.object<InputDeviceConfigurableAudioChannelPairConfig>(
    {
      id: s.optional(s.int()),
      profile: s.optional(s.lazy(() => profileInputDeviceConfigurableAudioChannelPairConfigSchema)),
      _keysMap: {
        id: "Id",
        profile: "Profile",
      },
    },
    { additionalProperties: s.json() },
  );
