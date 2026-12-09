import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Offering type, e.g. 'NO_UPFRONT' */
export const OfferingType = {
  NoUpfront: "NO_UPFRONT",
} as const;
export type OfferingType = (typeof OfferingType)[keyof typeof OfferingType] | (string & {});

export const offeringTypeSchema: EnumSchema<OfferingType> = s.enumOf<OfferingType>(OfferingType);
