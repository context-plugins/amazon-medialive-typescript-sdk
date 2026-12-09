import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the codec for the video that the device produces. Only UHD devices can specify this
 * parameter.
 */
export const CodecInputDeviceConfigurableSettings = {
  Hevc: "HEVC",
  Avc: "AVC",
} as const;
export type CodecInputDeviceConfigurableSettings =
  | (typeof CodecInputDeviceConfigurableSettings)[keyof typeof CodecInputDeviceConfigurableSettings]
  | (string & {});

export const codecInputDeviceConfigurableSettingsSchema: EnumSchema<CodecInputDeviceConfigurableSettings> =
  s.enumOf<CodecInputDeviceConfigurableSettings>(CodecInputDeviceConfigurableSettings);
