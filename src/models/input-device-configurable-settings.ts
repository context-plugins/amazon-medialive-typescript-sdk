import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codecInputDeviceConfigurableSettingsSchema,
  type CodecInputDeviceConfigurableSettings,
} from "./codec-input-device-configurable-settings.js";
import {
  configuredInputInputDeviceConfigurableSettingsSchema,
  type ConfiguredInputInputDeviceConfigurableSettings,
} from "./configured-input-input-device-configurable-settings.js";
import {
  inputDeviceConfigurableAudioChannelPairConfigSchema,
  type InputDeviceConfigurableAudioChannelPairConfig,
} from "./input-device-configurable-audio-channel-pair-config.js";
import {
  inputDeviceMediaConnectConfigurableSettingsSchema,
  type InputDeviceMediaConnectConfigurableSettings,
} from "./input-device-media-connect-configurable-settings.js";

export type InputDeviceConfigurableSettings = {
  /**
   * The input source that you want to use. If the device has a source connected to only one of its
   * input ports, or if you don't care which source the device sends, specify Auto. If the device
   * has sources connected to both its input ports, and you want to use a specific source, specify
   * the source.
   */
  configuredInput?: ConfiguredInputInputDeviceConfigurableSettings;
  /**
   * The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source
   * video.
   */
  maxBitrate?: number;
  /** The Link device's buffer size (latency) in milliseconds (ms). */
  latencyMs?: number;
  /**
   * Choose the codec for the video that the device produces. Only UHD devices can specify this
   * parameter.
   */
  codec?: CodecInputDeviceConfigurableSettings;
  mediaconnectSettings?: InputDeviceMediaConnectConfigurableSettings;
  /**
   * An array of eight audio configurations, one for each audio pair in the source. Set up each
   * audio configuration either to exclude the pair, or to format it and include it in the output
   * from the device. This parameter applies only to UHD devices, and only when the device is
   * configured as the source for a MediaConnect flow. For an HD device, you configure the audio by
   * setting up audio selectors in the channel configuration.
   */
  audioChannelPairs?: InputDeviceConfigurableAudioChannelPairConfig[];
  /**
   * Choose the resolution of the Link device's source (HD or UHD). Make sure the resolution matches
   * the current source from the device. This value determines MediaLive resource allocation and
   * billing for this input. Only UHD devices can specify this parameter.
   */
  inputResolution?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceConfigurableSettingsSchema: Schema<InputDeviceConfigurableSettings> =
  s.object<InputDeviceConfigurableSettings>(
    {
      configuredInput: s.optional(s.lazy(() => configuredInputInputDeviceConfigurableSettingsSchema)),
      maxBitrate: s.optional(s.int()),
      latencyMs: s.optional(s.int()),
      codec: s.optional(s.lazy(() => codecInputDeviceConfigurableSettingsSchema)),
      mediaconnectSettings: s.optional(s.lazy(() => inputDeviceMediaConnectConfigurableSettingsSchema)),
      audioChannelPairs: s.optional(
        s.array(s.lazy(() => inputDeviceConfigurableAudioChannelPairConfigSchema)),
      ),
      inputResolution: s.optional(s.string()),
      _keysMap: {
        configuredInput: "ConfiguredInput",
        maxBitrate: "MaxBitrate",
        latencyMs: "LatencyMs",
        codec: "Codec",
        mediaconnectSettings: "MediaconnectSettings",
        audioChannelPairs: "AudioChannelPairs",
        inputResolution: "InputResolution",
      },
    },
    { additionalProperties: s.json() },
  );
