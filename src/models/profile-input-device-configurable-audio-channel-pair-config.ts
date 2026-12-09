import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The profile to set for one audio pair configuration. Choose an enumeration value. Each value
 * describes one audio configuration using the format (rate control
 * algorithm)-(codec)_(quality)-(bitrate in bytes). For example, CBR-AAC_HQ-192000. Or choose
 * DISABLED, in which case the device won't produce audio for this pair.
 */
export const ProfileInputDeviceConfigurableAudioChannelPairConfig = {
  Disabled: "DISABLED",
  VbrAacHhe16000: "VBR-AAC_HHE-16000",
  VbrAacHe64000: "VBR-AAC_HE-64000",
  VbrAacLc128000: "VBR-AAC_LC-128000",
  CbrAacHq192000: "CBR-AAC_HQ-192000",
  CbrAacHq256000: "CBR-AAC_HQ-256000",
  CbrAacHq384000: "CBR-AAC_HQ-384000",
  CbrAacHq512000: "CBR-AAC_HQ-512000",
} as const;
export type ProfileInputDeviceConfigurableAudioChannelPairConfig =
  | (typeof ProfileInputDeviceConfigurableAudioChannelPairConfig)[keyof typeof ProfileInputDeviceConfigurableAudioChannelPairConfig]
  | (string & {});

export const profileInputDeviceConfigurableAudioChannelPairConfigSchema: EnumSchema<ProfileInputDeviceConfigurableAudioChannelPairConfig> =
  s.enumOf<ProfileInputDeviceConfigurableAudioChannelPairConfig>(
    ProfileInputDeviceConfigurableAudioChannelPairConfig,
  );
