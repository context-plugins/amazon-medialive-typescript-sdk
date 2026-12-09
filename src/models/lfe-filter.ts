import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only
 * valid in codingMode32Lfe mode.
 */
export const LfeFilter = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type LfeFilter = (typeof LfeFilter)[keyof typeof LfeFilter] | (string & {});

export const lfeFilterSchema: EnumSchema<LfeFilter> = s.enumOf<LfeFilter>(LfeFilter);
