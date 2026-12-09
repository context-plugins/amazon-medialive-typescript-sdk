import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only
 * valid with codingMode32 coding mode.
 */
export const LfeFilterEac3Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type LfeFilterEac3Settings =
  | (typeof LfeFilterEac3Settings)[keyof typeof LfeFilterEac3Settings]
  | (string & {});

export const lfeFilterEac3SettingsSchema: EnumSchema<LfeFilterEac3Settings> =
  s.enumOf<LfeFilterEac3Settings>(LfeFilterEac3Settings);
