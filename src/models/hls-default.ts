import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether MediaPackage should set this output as the default rendition in the HLS
 * manifest. YES means this must be the default. NO means this should never be the default. OMIT
 * means MediaPackage decides what to set on this rendition. When you consider all the renditions,
 * follow these guidelines. You can set zero or one renditions to YES. You can set zero or more
 * renditions to NO, but you can't set all renditions to NO. You can set zero, some, or all to OMIT.
 */
export const HlsDefault = {
  No: "NO",
  Omit: "OMIT",
  Yes: "YES",
} as const;
export type HlsDefault = (typeof HlsDefault)[keyof typeof HlsDefault] | (string & {});

export const hlsDefaultSchema: EnumSchema<HlsDefault> = s.enumOf<HlsDefault>(HlsDefault);
