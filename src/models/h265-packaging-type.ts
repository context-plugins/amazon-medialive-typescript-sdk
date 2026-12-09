import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only applicable when this output is referencing an H.265 video description. Specifies whether MP4
 * segments should be packaged as HEV1 or HVC1.
 */
export const H265PackagingType = {
  Hev1: "HEV1",
  Hvc1: "HVC1",
} as const;
export type H265PackagingType = (typeof H265PackagingType)[keyof typeof H265PackagingType] | (string & {});

export const h265PackagingTypeSchema: EnumSchema<H265PackagingType> =
  s.enumOf<H265PackagingType>(H265PackagingType);
