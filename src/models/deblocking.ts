import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable or disable the deblocking filter for this codec. The filter reduces blocking artifacts at
 * block boundaries, which improves overall video quality. If the filter is disabled, visible block
 * edges might appear in the output, especially at lower bitrates.
 */
export const Deblocking = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Deblocking = (typeof Deblocking)[keyof typeof Deblocking] | (string & {});

export const deblockingSchema: EnumSchema<Deblocking> = s.enumOf<Deblocking>(Deblocking);
