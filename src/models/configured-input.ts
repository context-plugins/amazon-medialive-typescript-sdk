import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source at the input device that is currently active. You can specify this source. */
export const ConfiguredInput = {
  Auto: "AUTO",
  Hdmi: "HDMI",
  Sdi: "SDI",
} as const;
export type ConfiguredInput = (typeof ConfiguredInput)[keyof typeof ConfiguredInput] | (string & {});

export const configuredInputSchema: EnumSchema<ConfiguredInput> = s.enumOf<ConfiguredInput>(ConfiguredInput);
