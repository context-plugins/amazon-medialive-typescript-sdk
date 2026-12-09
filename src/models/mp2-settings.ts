import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codingModeMp2SettingsSchema, type CodingModeMp2Settings } from "./coding-mode-mp2-settings.js";

export type Mp2Settings = {
  /** Average bitrate in bits/second. */
  bitrate?: number;
  /**
   * The MPEG2 Audio coding mode. Valid values are codingMode10 (for mono) or codingMode20 (for
   * stereo).
   */
  codingMode?: CodingModeMp2Settings;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mp2SettingsSchema: Schema<Mp2Settings> = s.object<Mp2Settings>(
  {
    bitrate: s.optional(s.float64()),
    codingMode: s.optional(s.lazy(() => codingModeMp2SettingsSchema)),
    sampleRate: s.optional(s.float64()),
    _keysMap: {
      bitrate: "Bitrate",
      codingMode: "CodingMode",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
