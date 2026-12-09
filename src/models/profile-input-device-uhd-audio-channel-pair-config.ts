import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The profile for one audio pair configuration. This property describes one audio configuration in
 * the format (rate control algorithm)-(codec)_(quality)-(bitrate in bytes). For example,
 * CBR-AAC_HQ-192000. Or DISABLED, in which case the device won't produce audio for this pair.
 */
export const ProfileInputDeviceUhdAudioChannelPairConfig = {
  Disabled: "DISABLED",
  VbrAacHhe16000: "VBR-AAC_HHE-16000",
  VbrAacHe64000: "VBR-AAC_HE-64000",
  VbrAacLc128000: "VBR-AAC_LC-128000",
  CbrAacHq192000: "CBR-AAC_HQ-192000",
  CbrAacHq256000: "CBR-AAC_HQ-256000",
  CbrAacHq384000: "CBR-AAC_HQ-384000",
  CbrAacHq512000: "CBR-AAC_HQ-512000",
} as const;
export type ProfileInputDeviceUhdAudioChannelPairConfig =
  | (typeof ProfileInputDeviceUhdAudioChannelPairConfig)[keyof typeof ProfileInputDeviceUhdAudioChannelPairConfig]
  | (string & {});

export const profileInputDeviceUhdAudioChannelPairConfigSchema: EnumSchema<ProfileInputDeviceUhdAudioChannelPairConfig> =
  s.enumOf<ProfileInputDeviceUhdAudioChannelPairConfig>(ProfileInputDeviceUhdAudioChannelPairConfig);
