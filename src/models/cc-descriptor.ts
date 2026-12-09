import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to enabled, generates captionServiceDescriptor in PMT. */
export const CcDescriptor = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type CcDescriptor = (typeof CcDescriptor)[keyof typeof CcDescriptor] | (string & {});

export const ccDescriptorSchema: EnumSchema<CcDescriptor> = s.enumOf<CcDescriptor>(CcDescriptor);
