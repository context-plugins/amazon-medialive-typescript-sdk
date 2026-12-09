import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first). */
export const ScanTypeMpeg2Settings = {
  Interlaced: "INTERLACED",
  Progressive: "PROGRESSIVE",
} as const;
export type ScanTypeMpeg2Settings =
  | (typeof ScanTypeMpeg2Settings)[keyof typeof ScanTypeMpeg2Settings]
  | (string & {});

export const scanTypeMpeg2SettingsSchema: EnumSchema<ScanTypeMpeg2Settings> =
  s.enumOf<ScanTypeMpeg2Settings>(ScanTypeMpeg2Settings);
