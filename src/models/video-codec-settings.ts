import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { av1SettingsSchema, type Av1Settings } from "./av1-settings.js";
import { frameCaptureSettingsSchema, type FrameCaptureSettings } from "./frame-capture-settings.js";
import { h264SettingsSchema, type H264Settings } from "./h264-settings.js";
import { h265SettingsSchema, type H265Settings } from "./h265-settings.js";
import { mpeg2SettingsSchema, type Mpeg2Settings } from "./mpeg2-settings.js";

export type VideoCodecSettings = {
  frameCaptureSettings?: FrameCaptureSettings;
  h264Settings?: H264Settings;
  h265Settings?: H265Settings;
  mpeg2Settings?: Mpeg2Settings;
  av1Settings?: Av1Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoCodecSettingsSchema: Schema<VideoCodecSettings> = s.object<VideoCodecSettings>(
  {
    frameCaptureSettings: s.optional(s.lazy(() => frameCaptureSettingsSchema)),
    h264Settings: s.optional(s.lazy(() => h264SettingsSchema)),
    h265Settings: s.optional(s.lazy(() => h265SettingsSchema)),
    mpeg2Settings: s.optional(s.lazy(() => mpeg2SettingsSchema)),
    av1Settings: s.optional(s.lazy(() => av1SettingsSchema)),
    _keysMap: {
      frameCaptureSettings: "FrameCaptureSettings",
      h264Settings: "H264Settings",
      h265Settings: "H265Settings",
      mpeg2Settings: "Mpeg2Settings",
      av1Settings: "Av1Settings",
    },
  },
  { additionalProperties: s.json() },
);
