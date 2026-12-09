import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeInputSchema, type ActiveInput } from "./active-input.js";
import {
  codecInputDeviceUhdSettingsSchema,
  type CodecInputDeviceUhdSettings,
} from "./codec-input-device-uhd-settings.js";
import { configuredInputSchema, type ConfiguredInput } from "./configured-input.js";
import { deviceStateSchema, type DeviceState } from "./device-state.js";
import {
  inputDeviceMediaConnectSettingsSchema,
  type InputDeviceMediaConnectSettings,
} from "./input-device-media-connect-settings.js";
import {
  inputDeviceUhdAudioChannelPairConfigSchema,
  type InputDeviceUhdAudioChannelPairConfig,
} from "./input-device-uhd-audio-channel-pair-config.js";
import { scanTypeVariantOkaiygSchema, type ScanTypeVariantOkaiyg } from "./scan-type-variant-okaiyg.js";

export type InputDeviceUhdSettings = {
  /**
   * If you specified Auto as the configured input, specifies which of the sources is currently
   * active (SDI or HDMI).
   */
  activeInput?: ActiveInput;
  /** The source at the input device that is currently active. You can specify this source. */
  configuredInput?: ConfiguredInput;
  /** The state of the input device. */
  deviceState?: DeviceState;
  /** The frame rate of the video source. */
  framerate?: number;
  /** The height of the video source, in pixels. */
  height?: number;
  /**
   * The current maximum bitrate for ingesting this source, in bits per second. You can specify this
   * maximum.
   */
  maxBitrate?: number;
  /** The scan type of the video source. */
  scanType?: ScanTypeVariantOkaiyg;
  /** The width of the video source, in pixels. */
  width?: number;
  /** The Link device's buffer size (latency) in milliseconds (ms). You can specify this value. */
  latencyMs?: number;
  /** The codec for the video that the device produces. */
  codec?: CodecInputDeviceUhdSettings;
  mediaconnectSettings?: InputDeviceMediaConnectSettings;
  /**
   * An array of eight audio configurations, one for each audio pair in the source. Each audio
   * configuration specifies either to exclude the pair, or to format it and include it in the
   * output from the UHD device. Applies only when the device is configured as the source for a
   * MediaConnect flow.
   */
  audioChannelPairs?: InputDeviceUhdAudioChannelPairConfig[];
  /**
   * The resolution of the Link device's source (HD or UHD). This value determines MediaLive
   * resource allocation and billing for this input.
   */
  inputResolution?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceUhdSettingsSchema: Schema<InputDeviceUhdSettings> = s.object<InputDeviceUhdSettings>(
  {
    activeInput: s.optional(s.lazy(() => activeInputSchema)),
    configuredInput: s.optional(s.lazy(() => configuredInputSchema)),
    deviceState: s.optional(s.lazy(() => deviceStateSchema)),
    framerate: s.optional(s.float64()),
    height: s.optional(s.int()),
    maxBitrate: s.optional(s.int()),
    scanType: s.optional(s.lazy(() => scanTypeVariantOkaiygSchema)),
    width: s.optional(s.int()),
    latencyMs: s.optional(s.int()),
    codec: s.optional(s.lazy(() => codecInputDeviceUhdSettingsSchema)),
    mediaconnectSettings: s.optional(s.lazy(() => inputDeviceMediaConnectSettingsSchema)),
    audioChannelPairs: s.optional(s.array(s.lazy(() => inputDeviceUhdAudioChannelPairConfigSchema))),
    inputResolution: s.optional(s.string()),
    _keysMap: {
      activeInput: "ActiveInput",
      configuredInput: "ConfiguredInput",
      deviceState: "DeviceState",
      framerate: "Framerate",
      height: "Height",
      maxBitrate: "MaxBitrate",
      scanType: "ScanType",
      width: "Width",
      latencyMs: "LatencyMs",
      codec: "Codec",
      mediaconnectSettings: "MediaconnectSettings",
      audioChannelPairs: "AudioChannelPairs",
      inputResolution: "InputResolution",
    },
  },
  { additionalProperties: s.json() },
);
