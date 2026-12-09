import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutputUsage = {
  MultiviewEqualSizeView: "MULTIVIEW_EQUAL_SIZE_VIEW",
  MultiviewPrimaryView: "MULTIVIEW_PRIMARY_VIEW",
  MultiviewSecondaryView: "MULTIVIEW_SECONDARY_VIEW",
} as const;
export type OutputUsage = (typeof OutputUsage)[keyof typeof OutputUsage] | (string & {});

export const outputUsageSchema: EnumSchema<OutputUsage> = s.enumOf<OutputUsage>(OutputUsage);
