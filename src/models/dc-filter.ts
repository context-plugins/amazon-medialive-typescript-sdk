import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to enabled, activates a DC highpass filter for all input channels. */
export const DcFilter = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type DcFilter = (typeof DcFilter)[keyof typeof DcFilter] | (string & {});

export const dcFilterSchema: EnumSchema<DcFilter> = s.enumOf<DcFilter>(DcFilter);
