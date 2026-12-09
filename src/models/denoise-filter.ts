import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable the denoise filter when filtering. */
export const DenoiseFilter = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type DenoiseFilter = (typeof DenoiseFilter)[keyof typeof DenoiseFilter] | (string & {});

export const denoiseFilterSchema: EnumSchema<DenoiseFilter> = s.enumOf<DenoiseFilter>(DenoiseFilter);
