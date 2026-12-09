import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the scan type of the output to progressive or top-field-first interlaced. */
export const ScanType = {
  Interlaced: "INTERLACED",
  Progressive: "PROGRESSIVE",
} as const;
export type ScanType = (typeof ScanType)[keyof typeof ScanType] | (string & {});

export const scanTypeSchema: EnumSchema<ScanType> = s.enumOf<ScanType>(ScanType);
