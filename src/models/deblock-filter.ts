import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable the deblock filter when filtering. */
export const DeblockFilter = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type DeblockFilter = (typeof DeblockFilter)[keyof typeof DeblockFilter] | (string & {});

export const deblockFilterSchema: EnumSchema<DeblockFilter> = s.enumOf<DeblockFilter>(DeblockFilter);
