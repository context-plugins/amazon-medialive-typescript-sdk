import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeInputSchema, type ActiveInput } from "./active-input.js";
import { configuredInputSchema, type ConfiguredInput } from "./configured-input.js";
import { deviceStateSchema, type DeviceState } from "./device-state.js";
import { scanTypeVariantOkaiygSchema, type ScanTypeVariantOkaiyg } from "./scan-type-variant-okaiyg.js";

export type InputDeviceHdSettings = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceHdSettingsSchema: Schema<InputDeviceHdSettings> = s.object<InputDeviceHdSettings>(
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
    },
  },
  { additionalProperties: s.json() },
);
