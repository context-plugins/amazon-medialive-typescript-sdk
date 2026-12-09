import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The input source that you want to use. If the device has a source connected to only one of its
 * input ports, or if you don't care which source the device sends, specify Auto. If the device has
 * sources connected to both its input ports, and you want to use a specific source, specify the
 * source.
 */
export const ConfiguredInputInputDeviceConfigurableSettings = {
  Auto: "AUTO",
  Hdmi: "HDMI",
  Sdi: "SDI",
} as const;
export type ConfiguredInputInputDeviceConfigurableSettings =
  | (typeof ConfiguredInputInputDeviceConfigurableSettings)[keyof typeof ConfiguredInputInputDeviceConfigurableSettings]
  | (string & {});

export const configuredInputInputDeviceConfigurableSettingsSchema: EnumSchema<ConfiguredInputInputDeviceConfigurableSettings> =
  s.enumOf<ConfiguredInputInputDeviceConfigurableSettings>(ConfiguredInputInputDeviceConfigurableSettings);
