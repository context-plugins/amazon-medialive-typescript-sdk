import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The codec for the video that the device produces. */
export const CodecInputDeviceUhdSettings = {
  Hevc: "HEVC",
  Avc: "AVC",
} as const;
export type CodecInputDeviceUhdSettings =
  | (typeof CodecInputDeviceUhdSettings)[keyof typeof CodecInputDeviceUhdSettings]
  | (string & {});

export const codecInputDeviceUhdSettingsSchema: EnumSchema<CodecInputDeviceUhdSettings> =
  s.enumOf<CodecInputDeviceUhdSettings>(CodecInputDeviceUhdSettings);
