import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets LATM / LOAS AAC output for raw containers. */
export const RawFormat = {
  LatmLoas: "LATM_LOAS",
  None: "NONE",
} as const;
export type RawFormat = (typeof RawFormat)[keyof typeof RawFormat] | (string & {});

export const rawFormatSchema: EnumSchema<RawFormat> = s.enumOf<RawFormat>(RawFormat);
