import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Units for duration, e.g. 'MONTHS' */
export const DurationUnits = {
  Months: "MONTHS",
} as const;
export type DurationUnits = (typeof DurationUnits)[keyof typeof DurationUnits] | (string & {});

export const durationUnitsSchema: EnumSchema<DurationUnits> = s.enumOf<DurationUnits>(DurationUnits);
