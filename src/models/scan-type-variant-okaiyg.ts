import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scan type of the video source. */
export const ScanTypeVariantOkaiyg = {
  Interlaced: "INTERLACED",
  Progressive: "PROGRESSIVE",
} as const;
export type ScanTypeVariantOkaiyg =
  | (typeof ScanTypeVariantOkaiyg)[keyof typeof ScanTypeVariantOkaiyg]
  | (string & {});

export const scanTypeVariantOkaiygSchema: EnumSchema<ScanTypeVariantOkaiyg> =
  s.enumOf<ScanTypeVariantOkaiyg>(ScanTypeVariantOkaiyg);
